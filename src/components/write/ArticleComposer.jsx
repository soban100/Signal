import { useState } from 'react';
import Button from '../ui/Button';
import Tag from '../ui/Tag';

export default function ArticleComposer({
  placeholder = 'Tell the story, show the code, save someone a day…',
  onPublish,
  onSaveDraft,
}) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const publish = () => {
    onPublish?.({ title, body });
    setTitle('');
    setBody('');
  };

  return (
    <div className="bg-surface border border-border rounded-l p-5 shadow-s" style={{ marginBottom: 0 }}>
      <h5>New article</h5>
      <input
        className="w-full border-none bg-transparent outline-none text-lg font-semibold text-ink placeholder:text-ink-3 mt-1"
        placeholder="Untitled article"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="w-full min-h-[220px] resize-y border-none bg-transparent outline-none text-sm text-ink leading-relaxed placeholder:text-ink-3 mt-3"
        placeholder={placeholder}
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Tag>Draft</Tag>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button onClick={() => onSaveDraft?.({ title, body })}>Save draft</Button>
          <Button variant="grad" onClick={publish}>
            Publish
          </Button>
        </div>
      </div>
    </div>
  );
}
