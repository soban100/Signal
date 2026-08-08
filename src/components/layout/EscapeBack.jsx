import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { closeTopOverlay, hasOpenOverlay } from '../../overlays';

const HISTORY_KEY = 'signal-nav-stack';

export const readStack = () => {
  try {
    return JSON.parse(sessionStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
};

const isEditable = (t) =>
  t &&
  (t.tagName === 'INPUT' ||
    t.tagName === 'TEXTAREA' ||
    t.tagName === 'SELECT' ||
    t.isContentEditable);

export default function EscapeBack() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handler = (e) => {
      if (e.key !== 'Escape') return;
      if (isEditable(e.target)) return;
      if (hasOpenOverlay()) {
        e.preventDefault();
        closeTopOverlay();
        return;
      }
      if (location.pathname === '/') return;
      e.preventDefault();
      const stack = readStack();
      const prev = stack.length >= 2 ? stack[stack.length - 2] : null;
      if (prev && prev !== location.pathname) {
        sessionStorage.setItem(HISTORY_KEY, JSON.stringify(stack.slice(0, -1)));
        navigate(prev);
      } else if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [navigate, location.pathname]);

  return null;
}
