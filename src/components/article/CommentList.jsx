import Avatar from '../ui/Avatar';
import Eyebrow from '../ui/Eyebrow';

export function CommentItem({ comment }) {
  return (
    <div className="flex gap-3 border-t border-border-soft py-[18px]">
      <Avatar initials={comment.initials} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 text-[13px]">
          <b className="font-semibold">{comment.name}</b>
          <span className="text-[11.5px] text-ink-3">{comment.time}</span>
        </div>
        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-2">{comment.text}</p>
      </div>
    </div>
  );
}

export default function CommentList({ comments, count, title }) {
  return (
    <>
      <Eyebrow style={{ display: 'block', marginBottom: 18 }}>
        {title || `Discussion · ${count ?? comments.length} comments`}
      </Eyebrow>
      {comments.map((c) => (
        <CommentItem key={c.name} comment={c} />
      ))}
    </>
  );
}
