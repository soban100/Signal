import { grads, initials, ph } from '../../data';
import Avatar from '../ui/Avatar';
import { BookmarkSolidIcon, CheckIcon, ClockIcon, EyeIcon } from '../ui/Icons';

export const diffLabel = { easy: 'Beginner', med: 'Intermediate', hard: 'Advanced' };

export default function SolutionCard({ solution, index = 0, solved = false, onClick, onBookmark }) {
  const g = grads[index % grads.length];
  return (
    <div
      className="group bg-surface border border-border rounded-m overflow-hidden transition-[transform,box-shadow] ease-out duration-200 relative hover:-translate-y-[5px] hover:shadow-l"
      onClick={onClick}
      style={onClick ? { cursor: 'pointer' } : undefined}
    >
      <div className="h-[132px] relative overflow-hidden" style={{ background: ph(g[0] + '33', g[1] + '33') }}>
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.06]" style={{ background: ph(g[0], g[1]), opacity: 0.85 }} />
        <span
          className={`absolute top-2.5 left-2.5 font-mono text-[10px] font-semibold px-[9px] py-1 rounded-full backdrop-blur-[6px] ${
            solution.diff === 'easy'
              ? 'bg-success/20 text-success'
              : solution.diff === 'med'
                ? 'bg-warning/20 text-warning'
                : 'bg-danger/20 text-danger'
          }`}
        >
          {diffLabel[solution.diff] || solution.diff}
        </span>
        <button
          className="absolute top-2.5 right-2.5 w-[30px] h-[30px] rounded-[9px] bg-white/90 backdrop-blur-[6px] flex items-center justify-center text-ink-2 transition-transform duration-150 hover:scale-[1.08] hover:text-blue-600"
          aria-label="Bookmark"
          onClick={(e) => {
            e.stopPropagation();
            onBookmark?.(solution);
          }}
        >
          <BookmarkSolidIcon width="15" height="15" />
        </button>
        {(solution.solved || solved) && (
          <span className="absolute bottom-2.5 left-2.5 flex items-center gap-[5px] text-[10.5px] font-semibold text-white bg-[#148c50eb] pl-[7px] pr-[9px] py-1 rounded-full">
            <CheckIcon width="11" height="11" stroke="#fff" /> Solved
          </span>
        )}
      </div>
      <div className="px-[17px] py-4 pb-[17px]">
        <span className="font-mono text-[10.5px] text-blue-700 font-semibold tracking-[.03em]">{solution.cat}</span>
        <h3 className="text-[15.5px] font-semibold leading-[1.4] mt-[7px] tracking-[-.005em]">{solution.title}</h3>
        <div className="flex items-center justify-between mt-[15px] pt-3.5 border-t border-border-soft">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink-2">
            <Avatar initials={initials(solution.author)} size={22} />
            {solution.author}
          </div>
          <div className="flex gap-2.5 text-[11px] text-ink-3 font-mono">
            <span className="flex items-center gap-[3px]">
              <EyeIcon width="11" height="11" /> {solution.views}
            </span>
            <span className="flex items-center gap-[3px]">
              <ClockIcon width="11" height="11" /> {solution.time}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
