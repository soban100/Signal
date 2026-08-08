import { useState } from 'react';
import Button from '../ui/Button';
import VoteButton from '../ui/VoteButton';
import { CheckIcon } from '../ui/Icons';

export function ReplyItem({ reply, best }) {
  return (
    <div className="flex gap-[14px] rounded-[14px] border border-border bg-surface p-4">
      <VoteButton count={reply.v} />
      <div>
        <div className="mb-1.5 flex items-center gap-2.5">
          <b className="text-[13px] font-semibold">{reply.name}</b>
          <span className="font-mono text-[11px] text-ink-3">{reply.time}</span>
          {best && (
            <span className="ml-2.5 inline-flex items-center gap-1 rounded-full bg-success-bg px-[9px] py-[3px] font-mono text-[10.5px] font-semibold text-success">
              <CheckIcon width="11" height="11" stroke="#fff" /> Best answer
            </span>
          )}
        </div>
        <p className="text-[14px] leading-[1.65] text-ink-2">{reply.text}</p>
      </div>
    </div>
  );
}

export default function ReplyList({ replies, bestIndex = -1, onReply }) {
  const [text, setText] = useState('');
  return (
    <div className="mt-[18px] flex flex-col gap-[14px]">
      <h3 className="font-display text-[16px] font-semibold">{replies.length} answers</h3>
      {replies.map((r, i) => (
        <ReplyItem key={r.name + i} reply={r} best={i === bestIndex} />
      ))}
      <div className="mt-1.5 flex gap-2.5">
        <input
          className="flex-1 rounded-[11px] border border-border bg-surface-2 px-[14px] py-[11px] text-[13.5px] text-ink focus:border-blue-600 focus:outline-none"
          placeholder="Add your answer..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button
          variant="grad"
          disabled={!text.trim()}
          onClick={() => {
            onReply?.(text.trim());
            setText('');
          }}
        >
          Post answer
        </Button>
      </div>
    </div>
  );
}
