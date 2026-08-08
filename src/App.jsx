import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { pageTabs } from './data';
import { useTheme } from './theme';
import { readStack } from './components/layout/EscapeBack';
import EscapeBack from './components/layout/EscapeBack';
import { Rail, Shell, Topbar } from './components';
import MobileMenu from './components/layout/MobileMenu';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Topics from './pages/Topics';
import TopicDetail from './pages/TopicDetail';
import Article from './pages/Article';
import Search from './pages/Search';
import Paths from './pages/Paths';
import Community from './pages/Community';
import QuestionDetail from './pages/QuestionDetail';
import Dashboard from './pages/Dashboard';
import Bookmarks from './pages/Bookmarks';
import Profile from './pages/Profile';
import Collections from './pages/Collections';
import History from './pages/History';
import Write from './pages/Write';
import WriterStudio from './pages/WriterStudio';
import Blog from './pages/Blog';
import Policy from './pages/Policy';
import InfoPage from './pages/InfoPage';
import PotdPage from './pages/PotdPage';
import Settings from './pages/Settings';
import AdminLayout from './pages/admin/AdminLayout';
import Overview from './pages/admin/Overview';
import BlogsAdmin from './pages/admin/BlogsAdmin';
import ArticlesAdmin from './pages/admin/ArticlesAdmin';
import TopicsAdmin from './pages/admin/TopicsAdmin';
import PathsAdmin from './pages/admin/PathsAdmin';
import CommunityAdmin from './pages/admin/CommunityAdmin';
import HomeContentAdmin from './pages/admin/HomeContentAdmin';
import HeroAdmin from './pages/admin/HeroAdmin';
import ProblemOfTheDayAdmin from './pages/admin/ProblemOfTheDayAdmin';
import PolicyAdmin from './pages/admin/PolicyAdmin';
import UsersAdmin from './pages/admin/UsersAdmin';
import SettingsAdmin from './pages/admin/SettingsAdmin';
import NotFound from './pages/NotFound';
import { applyMeta, resolveSeo } from './seo';
import AnnouncementBanner from './components/admin/AnnouncementBanner';

const pageRoutes = {
  home: '/',
  explore: '/explore',
  topics: '/topics',
  article: '/article',
  paths: '/paths',
  community: '/community',
  dashboard: '/dashboard',
  bookmarks: '/bookmarks',
  collections: '/collections',
  history: '/history',
  write: '/write',
  studio: '/studio',
  settings: '/settings',
  profile: '/profile',
  admin: '/admin',
};

export default function App() {
  const { dark, toggleDark } = useTheme();
  const [railOpen, setRailOpen] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const page = location.pathname === '/' ? 'home' : location.pathname.split('/')[1] || 'home';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const p = location.pathname;
    const stack = readStack();
    if (stack[stack.length - 1] !== p) {
      stack.push(p);
      if (stack.length > 30) stack.shift();
      sessionStorage.setItem('signal-nav-stack', JSON.stringify(stack));
    }
  }, [location.pathname]);

  const navigateTo = (name, id) => {
    if (name === 'blog' && id) navigate(`/blog/${encodeURIComponent(id)}`);
    else if (pageRoutes[name]) navigate(pageRoutes[name]);
    else if (name) navigate('/dashboard');
  };

  const openPost = (id) => navigate(`/blog/${encodeURIComponent(id)}`);

  useEffect(() => {
    if (location.pathname.startsWith('/admin')) {
      applyMeta({
        title: 'Admin — Signal',
        description: 'Signal admin panel.',
        path: location.pathname,
        noindex: true,
      });
      return;
    }
    const meta = resolveSeo(location.pathname, location.search);
    applyMeta(meta);
  }, [location.pathname, location.search]);

  if (location.pathname.startsWith('/admin')) {
    return (
      <>
        <EscapeBack />
        <Routes>
          <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Overview />} />
          <Route path="blogs" element={<BlogsAdmin />} />
          <Route path="articles" element={<ArticlesAdmin />} />
          <Route path="topics" element={<TopicsAdmin />} />
          <Route path="paths" element={<PathsAdmin />} />
          <Route path="community" element={<CommunityAdmin />} />
          <Route path="home" element={<HomeContentAdmin />} />
          <Route path="hero" element={<HeroAdmin />} />
          <Route path="potd" element={<ProblemOfTheDayAdmin />} />
          <Route path="policy/:doc" element={<PolicyAdmin />} />
          <Route path="users" element={<UsersAdmin />} />
          <Route path="settings" element={<SettingsAdmin />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
      </>
    );
  }

  return (
    <>
      <EscapeBack />
      <Shell railOpen={railOpen}>
      <Rail page={page} open={railOpen} onNavigate={navigateTo} onToggle={() => setRailOpen((o) => !o)} />
      <div className="min-w-0">
        <AnnouncementBanner />
        <Topbar
          tabs={pageTabs}
          page={page}
          onNavigate={navigateTo}
          dark={dark}
          onToggleDark={toggleDark}
          onMenuToggle={() => setMenuOpen(true)}
        />
        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} page={page} onNavigate={navigateTo} />
        <div key={location.pathname} className="px-4 md:px-7 pb-[90px] animate-[pageIn_.35s_ease]">
          <Routes>
            <Route path="/" element={<Home onOpenPost={openPost} />} />
            <Route path="/explore" element={<Explore onOpenPost={openPost} />} />
            <Route path="/topics" element={<Topics />} />
            <Route path="/topics/:topicId" element={<TopicDetail onOpenPost={openPost} />} />
            <Route path="/article" element={<Article />} />
            <Route path="/search" element={<Search onOpenPost={openPost} />} />
            <Route path="/potd" element={<PotdPage />} />
            <Route path="/paths" element={<Paths />} />
            <Route path="/paths/:collectionId" element={<Paths />} />
            <Route path="/paths/:collectionId/:moduleTitle" element={<Paths />} />
            <Route path="/paths/:collectionId/:moduleTitle/:lessonIdx" element={<Paths />} />
            <Route path="/community" element={<Community />} />
            <Route path="/community/:qid" element={<QuestionDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/bookmarks" element={<Bookmarks onOpenPost={openPost} />} />
            <Route path="/profile" element={<Profile onOpenPost={openPost} />} />
            <Route path="/collections" element={<Collections onOpenPost={openPost} />} />
            <Route path="/collections/:collectionId" element={<Collections onOpenPost={openPost} />} />
            <Route path="/history" element={<History />} />
            <Route path="/privacy" element={<Policy />} />
            <Route path="/terms" element={<Policy />} />
            <Route path="/security" element={<Policy />} />
            <Route path="/guidelines" element={<InfoPage />} />
            <Route path="/analytics" element={<InfoPage />} />
            <Route path="/about" element={<InfoPage />} />
            <Route path="/careers" element={<InfoPage />} />
            <Route path="/press" element={<InfoPage />} />
            <Route path="/contact" element={<InfoPage />} />
            <Route path="/write" element={<Write />} />
            <Route path="/studio" element={<WriterStudio />} />
            <Route path="/settings" element={<Settings dark={dark} onToggleDark={toggleDark} />} />
            <Route path="/blog/:postId" element={<Blog />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
      </Shell>
    </>
  );
}
