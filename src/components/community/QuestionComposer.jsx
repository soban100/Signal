import { useState } from 'react';
import Button from '../ui/Button';

export default function QuestionComposer({ onAsk, onCancel }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState('');

  const submit = () => {
    if (!title.trim() || !body.trim()) return;
    onAsk?.({
      title: title.trim(),
      body: body.trim(),
      tags: tags
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
    });
    setTitle('');
    setBody('');
    setTags('');
  };

  return (
    <div className="mb-5 flex flex-col gap-3 rounded-m border border-border bg-surface p-[18px]">
      <input
        className="w-full rounded-s border border-border bg-surface-2 px-[14px] py-3 font-display text-[16px] font-semibold text-ink"
        placeholder="What is your question?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="w-full min-h-[120px] resize-y rounded-s border border-border bg-surface-2 p-[14px] font-body text-[14px] leading-[1.7] text-ink"
        placeholder="Give enough detail that someone can actually answer..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <input
        className="w-full rounded-s border border-border bg-surface-2 px-[14px] py-3 font-display text-[16px] font-semibold text-ink"
        placeholder="Tags, comma separated (react, hooks)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      <div className="flex justify-end gap-2">
        <Button onClick={onCancel}>Cancel</Button>
        <Button variant="grad" onClick={submit} disabled={!title.trim() || !body.trim()}>
          Post question
        </Button>
      </div>
    </div>
  );
}
