import { ChevronLeftIcon, ChevronRightIcon } from '../ui/Icons';

export default function ModuleDetail({ collection, module, index, onBack, onOpenLesson, onPrev, onNext }) {
  return (
    <>
      <button
        className="inline-flex items-center gap-1.5 mt-[26px] px-3 py-[7px] rounded-[9px] border border-border bg-surface text-ink-2 text-[12.5px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
        onClick={onBack}
      >
        <ChevronLeftIcon width="14" height="14" /> {collection.title}
      </button>
      <div className="pt-[34px] pb-1.5">
        <div className="font-mono text-[11px] tracking-[.1em] text-blue-700 font-semibold">MODULE 0{index + 1}</div>
        <h1 className="font-display text-[30px] font-bold mt-2 leading-[1.2]">{module.t}</h1>
        <p className="text-[14px] text-ink-2 mt-[10px] max-w-[620px] leading-[1.6]">{module.d}</p>
        <div className="flex gap-[14px] mt-[14px] text-[11.5px] text-ink-3 font-mono">
          <span>{module.meta}</span>
          <span>{module.lessons.length} chapters</span>
          <span>Reading · no video</span>
        </div>
      </div>

      <div className="flex flex-col gap-2 max-w-[720px] mt-6">
        {module.lessons.map((l, i) => (
          <button
            key={l.t}
            className="flex items-center gap-[14px] w-full bg-surface border border-border rounded-[12px] px-4 py-3 text-ink font-body text-[13.5px] font-medium text-left transition-[border-color,box-shadow] duration-150 group hover:border-blue-600 hover:shadow-[0_0_0_3px_var(--blue-50)]"
            onClick={() => onOpenLesson(i)}
          >
            <span className="font-mono text-[12px] text-ink-3 w-[28px] text-center shrink-0">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex-1">{l.t}</span>
            <span className="font-mono text-[11px] text-ink-3">{l.m}</span>
            <ChevronRightIcon width="14" height="14" className="text-ink-3 shrink-0 group-hover:text-blue-700" />
          </button>
        ))}
      </div>

      <div className="flex gap-3 mt-[34px] pt-5 border-t border-border-soft">
        {onPrev && (
          <button
            className="inline-flex items-center gap-1.5 px-3.5 py-[9px] rounded-[10px] border border-border bg-surface text-ink-2 text-[13px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
            onClick={onPrev}
          >
            <ChevronLeftIcon width="13" height="13" /> Previous module
          </button>
        )}
        {onNext && (
          <button
            className="inline-flex items-center gap-1.5 px-3.5 py-[9px] rounded-[10px] border border-border bg-surface text-ink-2 text-[13px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700 ml-auto"
            onClick={onNext}
          >
            Next module <ChevronRightIcon width="13" height="13" />
          </button>
        )}
      </div>
    </>
  );
}
