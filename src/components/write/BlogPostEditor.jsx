import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EditorTopbar from './EditorTopbar';
import RichTextEditor from './rich/RichTextEditor';
import PublishDrawer from './PublishDrawer';
import TitleInput, { CoverUpload } from './ui/TitleInput';
import useAutoSave from './hooks/useAutoSave';
import { useImageUpload } from './hooks/useImageUpload';
import { readSetting } from '../../userSettings';

const countWords = (s) => (s?.trim() ? s.trim().split(/\s+/).length : 0);

export const loadDraft = () => {
  try {
    const raw = localStorage.getItem('signal-editor-draft');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function BlogPostEditor({ onBack, onConvertToArticle }) {
  const navigate = useNavigate();
  const draft = useMemo(loadDraft, []);

  const [title, setTitle] = useState(draft?.title ?? '');
  const [cover, setCover] = useState(draft?.cover ?? '');
  const [doc, setDoc] = useState({ json: null, html: '', text: '' });
  const [drawer, setDrawer] = useState(false);
  const { upload } = useImageUpload();

  const autosavePage = useMemo(
    () => ({ title, cover, json: doc.json, html: doc.html }),
    [title, cover, doc]
  );
  const onSave = useCallback(() => {}, []);
  const autoSaveOn = readSetting('autosave', true);
  const autoSaveDelay = parseFloat(readSetting('autosave-interval', '1.5')) * 1000 || 1500;
  const showWordCount = readSetting('show-word-count', true);
  const { status } = useAutoSave(autosavePage, onSave, undefined, {
    enabled: autoSaveOn,
    delay: autoSaveDelay,
  });

  const words = countWords(title) + countWords(doc.text);
  const chars = title.length + (doc.text?.length || 0);
  const handleDocChange = useCallback((d) => setDoc(d), []);
  const handleUpload = useCallback((file) => upload(file), [upload]);

  return (
    <div className="max-w-[820px] mx-auto p-6">
      <EditorTopbar
        status={status}
        words={words}
        chars={chars}
        showCount={showWordCount}
        onBack={() => (onBack ? onBack() : navigate('/dashboard'))}
        onPublish={() => setDrawer(true)}
        secondary={onConvertToArticle ? 'Convert to article' : undefined}
        onSecondary={onConvertToArticle}
      />
      <div className="relative mt-4">
        <CoverUpload value={cover} onChange={setCover} />
        <TitleInput value={title} onChange={setTitle} />
        <RichTextEditor onDocChange={handleDocChange} onUploadImage={handleUpload} />
      </div>
      <PublishDrawer
        open={drawer}
        title={title}
        json={doc.json || {}}
        html={doc.html}
        words={words}
        onClose={() => setDrawer(false)}
        onPublish={() => {
          setDrawer(false);
          navigate('/dashboard');
        }}
      />
    </div>
  );
}