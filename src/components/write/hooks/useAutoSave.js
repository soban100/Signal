import { useEffect, useRef, useState } from 'react';

export const SAVE_KEY = 'signal-editor-draft';

/**
 * Debounced auto-save to localStorage (mock persistence).
 * - status: 'idle' | 'saving' | 'saved' | 'error'
 * - Warns on beforeunload when a change hasn't been written yet.
 */
export default function useAutoSave(page, onSave, storageKey = SAVE_KEY, opts = {}) {
  const initial = useRef(null);
  const debounceRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const enabled = opts.enabled !== false;
  const delay = typeof opts.delay === 'number' ? opts.delay : 1500;

  const serialize = (p) => JSON.stringify(p);
  const dirty = () => initial.current !== null && serialize(page) !== initial.current;

  // Load last draft once.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) onSave?.(JSON.parse(raw));
    } catch {
      /* ignore corrupt draft */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (initial.current === null) {
      initial.current = serialize(page);
      return;
    }
    if (serialize(page) === initial.current) return;
    if (!enabled) return;

    setStatus('saving');
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        localStorage.setItem(storageKey, serialize(page));
        initial.current = serialize(page);
        onSave?.(page);
        setStatus('saved');
      } catch {
        setStatus('error');
      }
      // settle back to idle so the pill isn't stuck on "Saved"
      setTimeout(() => setStatus('idle'), 1800);
    }, delay);

    return () => clearTimeout(debounceRef.current);
  }, [page, onSave, storageKey, enabled, delay]);

  useEffect(() => {
    const handler = (e) => {
      if (dirty()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, enabled]);

  return { status };
}