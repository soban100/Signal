-- ============================================================================
--  SIGNAL — DATABASE SCHEMA
--  PostgreSQL 13+
--  Scope: USER PANEL (identity, auth, profile, social graph, badges, activity)
--
--  Panel roadmap (separate schema files):
--    1. User panel        -> THIS FILE
--    2. Content panel     -> articles, topics, collections, bookmarks, history
--    3. Learning panel    -> paths, modules, lessons, progress, POTD
--    4. Community panel   -> questions, answers, votes, reports
--    5. Admin panel       -> roles, permissions, content overrides, audits
--
--  Conventions:
--    * snake_case table/column names, plural table names
--    * UUID primary keys (gen_random_uuid(), core since PG13)
--    * timestamptz everywhere, never timestamp
--    * soft delete via deleted_at (data is recoverable, unique handles stay usable)
--    * status/role/type columns use CHECK constraints, not PG enum types
--      (CHECKs are trivially alterable; PG enums need ALTER TYPE dance)
--    * secrets stored hashed (app-side argon2id); sessions store SHA-256 token hashes
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS citext;

-- ---------------------------------------------------------------------------
--  Shared helper: updated_at maintenance
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
    NEW.updated_at := now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
--  1. IDENTITY
-- ============================================================================

-- Core account record. Holds auth identity + lifecycle, NOT public profile
-- fields (those live in user_profiles so the public read-model can be
-- queried without touching auth data).
CREATE TABLE users (
    id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email               citext NOT NULL,
    username            citext NOT NULL,
    password_hash       text NOT NULL,                -- argon2id, app-side
    display_name        varchar(80) NOT NULL,
    role                varchar(20) NOT NULL DEFAULT 'user'
                        CHECK (role IN ('user', 'writer', 'moderator', 'admin')),
    status              varchar(20) NOT NULL DEFAULT 'active'
                        CHECK (status IN ('active', 'suspended', 'banned', 'pending')),
    avatar_url          text,
    avatar_ph           varchar(2)  NOT NULL DEFAULT '',   -- gradient initials fallback
    bio                 varchar(500),
    headline            varchar(120),
    location            varchar(120),
    website             varchar(2083),
    accepted_terms_at   timestamptz,
    marketing_opt_in    boolean NOT NULL DEFAULT false,
    last_seen_at        timestamptz,
    created_at          timestamptz NOT NULL DEFAULT now(),
    updated_at          timestamptz NOT NULL DEFAULT now(),
    deleted_at          timestamptz                     -- soft delete
);

-- Partial unique indexes: a deleted account frees its handle/email for reuse
-- without blocking historical references to the UUID.
CREATE UNIQUE INDEX users_email_key   ON users (email)    WHERE deleted_at IS NULL;
CREATE UNIQUE INDEX users_username_key ON users (username) WHERE deleted_at IS NULL;
CREATE INDEX users_last_seen_idx ON users (last_seen_at DESC) WHERE deleted_at IS NULL;

-- Handles are case-insensitive and whitespace-trimmed: enforce shape at the DB.
ALTER TABLE users ADD CONSTRAINT users_username_format
    CHECK (username ~ '^[a-z0-9._]{3,30}$');
ALTER TABLE users ADD CONSTRAINT users_email_format
    CHECK (email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$');
ALTER TABLE users ADD CONSTRAINT users_password_min_length
    CHECK (length(password_hash) >= 60);                -- argon2id string floor

CREATE TRIGGER users_set_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

COMMENT ON TABLE users IS 'Core account identity and lifecycle. Public profile data lives in user_profiles.';
COMMENT ON COLUMN users.role IS 'Coarse role for routing + UI. Fine-grained permissions live in the admin panel schema.';
COMMENT ON COLUMN users.status IS 'pending = email not verified yet. Suspended vs banned = temporary vs permanent.';

-- ---------------------------------------------------------------------------
--  OAuth identities (GitHub / Google / LinkedIn login)
-- ---------------------------------------------------------------------------
CREATE TABLE oauth_accounts (
    id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id           uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider          varchar(20) NOT NULL
                      CHECK (provider IN ('github', 'google', 'linkedin', 'twitter')),
    provider_user_id  varchar(128) NOT NULL,
    email             citext,
    access_token_enc  text,                              -- encrypted, app-side
    refresh_token_enc text,
    token_expires_at  timestamptz,
    created_at        timestamptz NOT NULL DEFAULT now(),
    updated_at        timestamptz NOT NULL DEFAULT now(),
    UNIQUE (provider, provider_user_id),
    UNIQUE (user_id, provider)
);

CREATE TRIGGER oauth_accounts_set_updated_at BEFORE UPDATE ON oauth_accounts
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ============================================================================
--  2. AUTHENTICATION / SECURITY
-- ============================================================================

-- Server-side session registry. Only the SHA-256 hash of the bearer token is
-- stored so a DB leak cannot be replayed directly.
CREATE TABLE user_sessions (
    id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id       uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash    char(64) NOT NULL UNIQUE,              -- sha256 hex of token
    ip            inet,
    user_agent    text,
    created_at    timestamptz NOT NULL DEFAULT now(),
    last_seen_at  timestamptz NOT NULL DEFAULT now(),
    expires_at    timestamptz NOT NULL,
    revoked_at    timestamptz                            -- explicit logout
);

CREATE INDEX user_sessions_user_idx ON user_sessions (user_id)
    WHERE revoked_at IS NULL;

-- Token issuance for password reset. Single-use, expiring, invalidated on use.
CREATE TABLE password_reset_tokens (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash char(64) NOT NULL UNIQUE,
    created_at timestamptz NOT NULL DEFAULT now(),
    expires_at timestamptz NOT NULL,
    used_at    timestamptz
);

CREATE INDEX password_reset_tokens_user_idx ON password_reset_tokens (user_id, created_at DESC);

-- Email verification tokens (also supports email-change confirmation).
CREATE TABLE email_verification_tokens (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    email      citext NOT NULL,                          -- address being verified
    token_hash char(64) NOT NULL UNIQUE,
    created_at timestamptz NOT NULL DEFAULT now(),
    expires_at timestamptz NOT NULL,
    used_at    timestamptz
);

-- Auth failure ledger. Enables per-account + per-IP rate limiting and
-- lockout decisions without grepping app logs.
CREATE TABLE login_attempts (
    id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email      citext,
    ip         inet NOT NULL,
    success    boolean NOT NULL,
    user_id    uuid REFERENCES users(id) ON DELETE SET NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX login_attempts_email_idx ON login_attempts (email, created_at DESC);
CREATE INDEX login_attempts_ip_idx    ON login_attempts (ip, created_at DESC);

-- 2FA / MFA envelope. Secret is encrypted at rest app-side.
CREATE TABLE user_security (
    user_id           uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    mfa_secret_enc    text,
    mfa_enabled_at    timestamptz,
    recovery_codes    text[],                             -- hashed, app-side
    updated_at        timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER user_security_set_updated_at BEFORE UPDATE ON user_security
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ============================================================================
--  3. PROFILE (public read-model) + PREFERENCES
-- ============================================================================

-- Public profile, intentionally separate from users: profile endpoints select
-- one row without touching hashes/tokens. Row exists once email is verified.
CREATE TABLE user_profiles (
    user_id     uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    handle      citext NOT NULL UNIQUE,                  -- @maya.j, editable
    role_line   varchar(120),                            -- "Staff Engineer · Frontend"
    is_pro      boolean NOT NULL DEFAULT false,
    location    varchar(120),
    website     varchar(2083),
    bio         text,
    tags        text[] NOT NULL DEFAULT '{}',            -- interests: react, system-design…
    joined_at   timestamptz NOT NULL DEFAULT now(),
    socials     jsonb NOT NULL DEFAULT '{}'              -- {github, twitter, linkedin, youtube}
                CHECK (jsonb_typeof(socials) = 'object')
);

COMMENT ON TABLE user_profiles IS 'Public-facing profile read-model (handle, bio, socials, tags).';
COMMENT ON COLUMN user_profiles.handle IS 'Public @handle; editable, case-insensitive unique.';

-- Per-user app settings. Known toggles as columns (indexable, typed);
-- jsonb extension slot for future settings without migrations.
CREATE TABLE user_preferences (
    user_id               uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    theme                 varchar(20) NOT NULL DEFAULT 'system'
                          CHECK (theme IN ('light', 'dark', 'system')),
    compact_density       boolean NOT NULL DEFAULT false,
    email_notifications   boolean NOT NULL DEFAULT true,
    weekly_digest         boolean NOT NULL DEFAULT true,
    product_updates       boolean NOT NULL DEFAULT false,
    editor_font           varchar(20) NOT NULL DEFAULT 'inter',
    extra                 jsonb NOT NULL DEFAULT '{}',
    updated_at            timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER user_preferences_set_updated_at BEFORE UPDATE ON user_preferences
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ============================================================================
--  4. SOCIAL GRAPH
-- ============================================================================

CREATE TABLE user_follows (
    follower_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    following_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at  timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (follower_id, following_id),
    CONSTRAINT user_follows_no_self CHECK (follower_id <> following_id)
);

-- Both lookup directions indexed; composite PK already covers follower scan.
CREATE INDEX user_follows_following_idx ON user_follows (following_id, created_at DESC);

COMMENT ON TABLE user_follows IS 'Directed follow graph. Two users can follow each other (no mutual constraint).';

-- ============================================================================
--  5. BADGES
-- ============================================================================

CREATE TABLE badges (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    slug        varchar(40) NOT NULL UNIQUE,             -- "top-3-percent-reputation"
    name        varchar(80) NOT NULL,
    description varchar(255) NOT NULL,
    icon        varchar(40) NOT NULL,                    -- lucide icon key
    criteria    jsonb NOT NULL DEFAULT '{}',             -- {metric, threshold} rules
    created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE user_badges (
    user_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    badge_id  uuid NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
    earned_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, badge_id)
);

CREATE INDEX user_badges_badge_idx ON user_badges (badge_id, earned_at DESC);

-- ============================================================================
--  6. ACTIVITY FEED + AGGREGATES
-- ============================================================================

-- Public activity feed ("Maya answered…", "Maya published…"). Polymorphic
-- target with a whitelist CHECK — acceptable here because the referent set is
-- small and the feed is append-mostly; join keys are resolved in the app.
CREATE TABLE user_activity (
    id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id     uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type        varchar(30) NOT NULL
                CHECK (type IN ('answer', 'publish', 'save', 'follow',
                                'create_collection', 'complete_lesson', 'attempt_potd')),
    target_type varchar(30) NOT NULL
                CHECK (target_type IN ('article', 'question', 'answer', 'collection',
                                       'lesson', 'user', 'potd')),
    target_id   uuid NOT NULL,
    meta        jsonb NOT NULL DEFAULT '{}',             -- optional excerpt for rendering
    created_at  timestamptz NOT NULL DEFAULT now(),
    UNIQUE (user_id, type, target_type, target_id)       -- dedupe (e.g. retries)
);

CREATE INDEX user_activity_feed_idx ON user_activity (user_id, created_at DESC);
CREATE INDEX user_activity_target_idx ON user_activity (target_type, target_id);

COMMENT ON COLUMN user_activity.target_id IS 'UUID of the row in the target_type table. Referential integrity is enforced app-side (whitelisted types).';

-- Denormalized counters + streak state. Updated by triggers below so the hot
-- profile/dashboard reads never aggregate live.
CREATE TABLE user_stats (
    user_id           uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    followers_count   integer NOT NULL DEFAULT 0 CHECK (followers_count >= 0),
    following_count   integer NOT NULL DEFAULT 0 CHECK (following_count >= 0),
    solutions_count   integer NOT NULL DEFAULT 0 CHECK (solutions_count >= 0),
    articles_count    integer NOT NULL DEFAULT 0 CHECK (articles_count >= 0),
    collections_count integer NOT NULL DEFAULT 0 CHECK (collections_count >= 0),
    reputation        integer NOT NULL DEFAULT 0,
    streak_current    integer NOT NULL DEFAULT 0,
    streak_longest    integer NOT NULL DEFAULT 0,
    last_active_date  date,
    updated_at        timestamptz NOT NULL DEFAULT now()
);

-- --- Trigger pair: keep follower/following counters in sync -----------------
CREATE OR REPLACE FUNCTION bump_follow_count() RETURNS trigger AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        INSERT INTO user_stats (user_id) VALUES (NEW.following_id) ON CONFLICT DO NOTHING;
        INSERT INTO user_stats (user_id) VALUES (NEW.follower_id)  ON CONFLICT DO NOTHING;
        UPDATE user_stats SET followers_count = followers_count + 1 WHERE user_id = NEW.following_id;
        UPDATE user_stats SET following_count = following_count + 1 WHERE user_id = NEW.follower_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE user_stats SET followers_count = GREATEST(followers_count - 1, 0) WHERE user_id = OLD.following_id;
        UPDATE user_stats SET following_count = GREATEST(following_count - 1, 0) WHERE user_id = OLD.follower_id;
    END IF;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER user_follows_maintain_stats
    AFTER INSERT OR DELETE ON user_follows
    FOR EACH ROW EXECUTE FUNCTION bump_follow_count();

-- Streak maintenance: daily activity bumps streak_current; a missed day resets.
CREATE OR REPLACE FUNCTION touch_streak() RETURNS trigger AS $$
DECLARE
    today date := current_date;
BEGIN
    INSERT INTO user_stats (user_id) VALUES (NEW.user_id) ON CONFLICT DO NOTHING;
    UPDATE user_stats
       SET last_active_date = today,
           streak_current = CASE
               WHEN last_active_date = today - 1 THEN streak_current + 1
               WHEN last_active_date = today     THEN streak_current
               ELSE 1
           END,
           streak_longest = GREATEST(streak_longest,
                                     CASE WHEN last_active_date = today THEN streak_current
                                          WHEN last_active_date = today - 1 THEN streak_current + 1
                                          ELSE 1 END),
           updated_at = now()
     WHERE user_id = NEW.user_id;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER user_activity_touch_streak
    AFTER INSERT ON user_activity
    FOR EACH ROW EXECUTE FUNCTION touch_streak();

-- ---------------------------------------------------------------------------
--  Seed: default preference + stats rows are created lazily by triggers.
--  Keeps signup INSERT minimal (single users row, ON CONFLICT everywhere else).
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION ensure_user_rows() RETURNS trigger AS $$
BEGIN
    INSERT INTO user_profiles (user_id, handle) VALUES (NEW.id, NEW.username) ON CONFLICT DO NOTHING;
    INSERT INTO user_preferences (user_id) VALUES (NEW.id) ON CONFLICT DO NOTHING;
    INSERT INTO user_stats (user_id) VALUES (NEW.id) ON CONFLICT DO NOTHING;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_ensure_read_models
    AFTER INSERT ON users
    FOR EACH ROW EXECUTE FUNCTION ensure_user_rows();
