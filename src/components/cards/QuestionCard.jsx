import Tag from '../ui/Tag';
import { CheckIcon, UsersIcon } from '../ui/Icons';

export default function QuestionCard({ question, onClick }) {
  return (
    <div className="bg-surface border border-border rounded-[16px] px-[22px] py-5 mb-3.5 flex gap-[18px]" onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
      <div>
        <h4 className="text-[15.5px] font-semibold leading-[1.4]">{question.t}</h4>
        <p className="text-[13px] text-ink-2 mt-2 leading-relaxed">{question.b}</p>
        <div className="flex gap-[7px] mt-3">
          {question.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
          {question.best ? (
            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-success bg-success-bg px-[9px] py-[3px] rounded-full ml-2.5">
              <CheckIcon width="11" height="11" stroke="#fff" /> Answered
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-4 mt-3.5 text-[11.5px] text-ink-3">
          <span className="flex items-center gap-1">
            <UsersIcon width="11" height="11" /> {question.r} replies
          </span>
          <span className="flex items-center gap-1">{question.time}</span>
        </div>
      </div>
    </div>
  );
}
