import VoteButton from '../ui/VoteButton';
import Tag from '../ui/Tag';
import { CheckIcon, UsersIcon } from '../ui/Icons';

export default function DiscussionRow({ discussion, onClick }) {
  return (
    <div className="flex gap-4 px-5 py-[18px] bg-surface items-start transition-colors duration-150 hover:bg-surface-2" onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
      <VoteButton count={discussion.v} />
      <div className="min-w-0 flex-1">
        <h4 className="text-[14.5px] font-semibold leading-[1.4]">
          {discussion.t}{' '}
          {discussion.best ? (
            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-success bg-success-bg px-[9px] py-[3px] rounded-full ml-2.5">
              <CheckIcon width="11" height="11" stroke="#fff" /> Best answer
            </span>
          ) : null}
        </h4>
        <div className="flex gap-3.5 mt-2 text-[11.5px] text-ink-3">
          <span className="flex items-center gap-1">
            <UsersIcon width="11" height="11" /> {discussion.repl} replies
          </span>
          <Tag style={{ padding: '2px 8px' }}>{discussion.tag}</Tag>
          <span className="flex items-center gap-1">{discussion.time}</span>
        </div>
      </div>
    </div>
  );
}
