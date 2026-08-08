import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bookmark,
  FileText,
  FolderOpen,
  MapPin,
  MessageSquare,
  Share2,
  UserPlus,
} from 'lucide-react';
import { collections, profile, profileActivity, topTags, trending } from '../data';
import { userProfile } from '../userSettings';
import { Avatar, Button, IconButton, SettingsPanel, SolutionCard, Tag, TopicCard } from '../components';

const activityIcon = {
  answer: MessageSquare,
  save: Bookmark,
  publish: FileText,
  follow: UserPlus,
  collection: FolderOpen,
};

const tabs = [
  { id: 'solutions', label: 'Solutions' },
  { id: 'collections', label: 'Collections' },
  { id: 'activity', label: 'Activity' },
  { id: 'about', label: 'About' },
  { id: 'settings', label: 'Settings' },
];

export default function Profile({ onOpenPost }) {
  const [tab, setTab] = useState('solutions');
  const navigate = useNavigate();
  const u = userProfile();
  const displayName = u.name || profile.name;
  const displayHandle = u.username
    ? u.username.startsWith('@')
      ? u.username
      : `@${u.username}`
    : profile.handle;
  const displayBio = u.bio || profile.bio;

  return (
    <>
      <div className="h-[172px] rounded-l relative overflow-hidden border border-border bg-surface">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(120deg,#F59E0B2b,#F973163d,#EC48992b)' }}
        />
        <div
          className="absolute -top-16 -right-10 w-64 h-64 rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle,#F9731659,transparent 70%)' }}
        />
        <div
          className="absolute -bottom-28 left-1/4 w-72 h-72 rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle,#EC489959,transparent 70%)' }}
        />
        <div
          className="absolute -bottom-20 right-1/3 w-56 h-56 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle,#F59E0B59,transparent 70%)' }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[72px]"
          style={{ background: 'linear-gradient(to top, var(--bg), transparent)' }}
        />
        {profile.pro && (
          <span className="absolute top-4 right-4 bg-linear-to-r from-blue-600 via-violet to-cyan text-white text-[10.5px] font-bold tracking-[.06em] px-3 py-1.5 rounded-full shadow-s">
            PRO MEMBER
          </span>
        )}
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5 px-1 sm:px-2 -mt-[52px] mb-8">
        <div className="flex items-end gap-4 sm:gap-5">
          <div className="p-[6px] rounded-full bg-bg shadow-m shrink-0">
            <Avatar name={displayName} size={96} />
          </div>
          <div className="pb-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="font-display text-[26px] font-bold tracking-[-0.01em] leading-tight">
                {displayName}
              </h1>
              <span className="bg-linear-to-r from-blue-600 via-violet to-cyan text-white text-[10.5px] font-bold px-2.5 py-1 rounded-full">
                PRO
              </span>
            </div>
            <p className="text-[13px] text-ink-3 font-mono mt-1.5">
              {displayHandle} · {profile.role}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 pb-1">
          <Button onClick={() => navigate('/settings')}>Edit profile</Button>
          <IconButton label="Share profile">
            <Share2 width="18" height="18" />
          </IconButton>
        </div>
      </div>

      <p className="text-[14.5px] text-ink-2 leading-[1.7] max-w-[720px]">{displayBio}</p>

      <div className="flex flex-wrap items-center gap-2 mt-4">
        {profile.tags.map((t) => (
          <Tag key={t}>#{t}</Tag>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-4 font-mono text-[12px] text-ink-3">
        <span className="flex items-center gap-1.5">
          <MapPin width="13" height="13" /> {profile.location}
        </span>
        <span>{profile.joined}</span>
        <a
          href={`https://${profile.website}`}
          className="text-blue-700 hover:underline decoration-dotted underline-offset-4"
        >
          {profile.website}
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-7 lg:grid-cols-2">
        {profile.stats.map((s) => (
          <div
            key={s.l}
            className="bg-surface border border-border rounded-m p-5 transition-[transform,box-shadow] ease-out duration-200 hover:-translate-y-[3px] hover:shadow-m"
          >
            <div className="font-display text-[26px] font-bold tracking-[-0.01em]">{s.v}</div>
            <div className="text-[13px] font-semibold mt-1">{s.l}</div>
            <div className="text-[11.5px] text-ink-3 mt-0.5 font-mono">{s.d}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-1.5 mt-8 overflow-x-auto pb-1 -mb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-[transform,background-color,color] ease-out duration-150 active:scale-95 active:duration-75${
              tab === t.id
                ? ' bg-ink text-bg'
                : ' bg-surface border border-border text-ink-2 hover:border-ink-3'
            }`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'solutions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px] mt-5">
          {trending.map((s, i) => (
            <SolutionCard key={s.title} solution={s} index={i} onClick={() => onOpenPost?.(s.id)} />
          ))}
        </div>
      )}

      {tab === 'collections' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 mt-5">
          {collections.map((c) => (
            <TopicCard key={c.id} topic={c} onClick={() => navigate(`/collections/${c.id}`)} />
          ))}
        </div>
      )}

      {tab === 'activity' && (
        <div className="flex flex-col mt-5 border border-border rounded-m bg-surface divide-y divide-border-soft overflow-hidden">
          {profileActivity.map((a, i) => {
            const Icon = activityIcon[a.icon] || FileText;
            return (
              <div key={i} className="flex items-center gap-4 px-5 py-4 transition-colors duration-150 hover:bg-border-soft/40">
                <div className="w-[34px] h-[34px] rounded-[10px] bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                  <Icon width="15" height="15" />
                </div>
                <p className="flex-1 min-w-0 text-[13.5px] text-ink-2 truncate">{a.text}</p>
                <span className="font-mono text-[11.5px] text-ink-3 shrink-0">{a.time}</span>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'settings' && <SettingsPanel />}

      {tab === 'about' && (
        <div className="grid grid-cols-1 gap-5 mt-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="bg-surface border border-border rounded-m p-6">
            <h3 className="font-display text-[16px] font-bold mb-3">About</h3>
            <p className="text-[14px] text-ink-2 leading-[1.75]">
              {displayBio} Signal member since 2021. I care about readable systems — code,
              architecture and the teams that ship them. When I'm not reviewing renders I'm
              pacing 5:00/km or arguing about cache invalidation on the internet.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {topTags.map((t) => (
                <Tag key={t}>#{t}</Tag>
              ))}
            </div>
          </div>
          <div className="bg-surface border border-border rounded-m p-6 h-fit">
            <h3 className="font-display text-[16px] font-bold mb-4">Details</h3>
            {[
              ['Location', profile.location],
              ['Member since', 'March 2021'],
              ['Role', 'Staff Engineer'],
              ['Time zone', 'CET (UTC+1)'],
              ['Languages', 'TypeScript · Rust · SQL'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 py-2.5 border-b border-border-soft last:border-0">
                <span className="text-[12.5px] text-ink-3">{k}</span>
                <span className="text-[13px] font-semibold text-right">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
