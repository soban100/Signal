import { useNavigate } from 'react-router-dom';
import {
  authors,
  discussions,
  paths,
  potd,
  topics,
  trending,
} from '../data';
import {
  AuthorMini,
  DiscussionRow,
  Footer,
  Newsletter,
  PathCard,
  ProblemOfTheDay,
  SectionHead,
  SectionNav,
  SolutionCard,
  SplitScreen,
  TopicCard,
} from '../components';

const adminHome = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-home'));
  } catch {
    return null;
  }
};

const homeSections = [
  { id: 'featured-topics', label: 'Featured topics' },
  { id: 'trending', label: 'Trending solutions' },
  { id: 'learning-paths', label: 'Learning paths' },
  { id: 'popular-authors', label: 'Popular authors' },
  { id: 'problem-of-the-day', label: 'Problem of the day' },
  { id: 'community', label: 'Community discussions' },
  { id: 'newsletter', label: 'Newsletter' },
];

export default function Home({ onOpenPost }) {
  const navigate = useNavigate();
  const home = adminHome() || {};
  const { eyebrow, title, subtitle } = home.hero || {};
  const potdOverride = home.potd || {};
  const footerOverride = home.footer || {};

  return (
    <>
      <SectionNav sections={homeSections} />
      <SplitScreen eyebrow={eyebrow} title={title} subtitle={subtitle} />

      <div id="featured-topics" className="py-[52px] scroll-mt-24">
        <SectionHead
          title="Featured topics"
          desc="Deep, living collections maintained by practitioners in the field"
          link="#"
          linkLabel="Browse all topics"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {topics.map((t) => (
            <TopicCard key={t.t} topic={t} onClick={() => navigate(`/topics/${t.id}`)} />
          ))}
        </div>
      </div>

      <div id="trending" className="py-[52px] relative scroll-mt-24">
        <SectionHead
          title="Trending solutions"
          desc="The answers the community is reaching for right now"
          link="#"
          linkLabel="See all"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px] relative z-[1]">
          {trending.map((s, i) => (
            <SolutionCard
              key={s.title}
              solution={s}
              index={i}
              onClick={() => onOpenPost?.(s.id)}
            />
          ))}
        </div>
      </div>

      <div id="learning-paths" className="py-[52px] scroll-mt-24">
        <SectionHead
          title="Learning paths"
          desc="Structured routes from first principles to production-ready"
          link="#"
          linkLabel="All paths"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
          {paths.map((p) => (
            <PathCard key={p.t} path={p} />
          ))}
        </div>
      </div>

      <div id="popular-authors" className="py-[52px] scroll-mt-24">
        <SectionHead
          title="Popular authors"
          desc="People whose answers keep showing up when it matters"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {authors.map((a) => (
            <AuthorMini key={a.c} name={a.n} role={a.r} avatarText={a.c} />
          ))}
        </div>
      </div>

      <div id="problem-of-the-day" className="py-[52px] scroll-mt-24">
        <SectionHead title="Problem of the day" desc="One curated challenge, refreshed every 24 hours" />
        <ProblemOfTheDay
          eyebrow={potdOverride.eyebrow || potd.eyebrow}
          title={potdOverride.title || potd.title}
          description={potdOverride.description || potd.description}
          tags={potdOverride.tags ? potdOverride.tags.split(',').map((t) => t.trim()) : potd.tags}
          cta={potdOverride.cta || potd.cta}
          onAttempt={() => navigate('/potd')}
        />
      </div>

      <div id="community" className="py-[52px] scroll-mt-24">
        <SectionHead
          title="Community discussions"
          desc="Open questions where a good answer is still worth points"
          link="#"
          linkLabel="Go to community"
        />
        <div className="flex flex-col gap-px border border-border rounded-m overflow-hidden bg-border-soft">
          {discussions.map((d) => (
            <DiscussionRow key={d.t} discussion={d} />
          ))}
        </div>
      </div>

      <div id="newsletter" className="py-[52px] scroll-mt-24">
        <Newsletter />
      </div>

      <Footer
        tagline={footerOverride.tagline || "A knowledge platform for people who'd rather solve the problem than scroll past it."}
        rightText={footerOverride.rightText || undefined}
        socials={footerOverride.socials}
        privacyUrl={footerOverride.privacyUrl}
        termsUrl={footerOverride.termsUrl}
        securityUrl={footerOverride.securityUrl}
      />
    </>
  );
}
