import { ChevronLeftIcon, ChevronRightIcon } from '../ui/Icons';

export default function LessonDetail({ module, index, lessonIndex, onBack, onPrev, onNext, onFinish }) {
  const lesson = module.lessons[lessonIndex];
  const isLast = lessonIndex === module.lessons.length - 1;

  return (
    <>
      <button
        className="inline-flex items-center gap-1.5 mt-[26px] px-3 py-[7px] rounded-[9px] border border-border bg-surface text-ink-2 text-[12.5px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
        onClick={onBack}
      >
        <ChevronLeftIcon width="14" height="14" /> {module.t}
      </button>
      <div className="pt-[34px] pb-1.5">
        <div className="font-mono text-[11px] tracking-[.1em] text-blue-700 font-semibold">
          MODULE 0{index + 1} · CHAPTER {String(lessonIndex + 1).padStart(2, '0')}
        </div>
        <h1 className="font-display text-[30px] font-bold mt-2 leading-[1.2]">{lesson.t}</h1>
        <p className="text-[14px] text-ink-2 mt-[10px] max-w-[620px] leading-[1.6]">
          {lesson.m} read · {isLast ? 'last chapter in this module' : 'continue to the next chapter when ready'}
        </p>
      </div>
      <div className="max-w-[720px] py-[26px] border-t border-border-soft mt-[26px]">
        <p className="text-[16px] leading-[1.8] text-ink">{lesson.p}</p>
      </div>
      <div className="flex gap-3 mt-[34px] pt-5 border-t border-border-soft">
        {onPrev ? (
          <button
            className="inline-flex items-center gap-1.5 px-3.5 py-[9px] rounded-[10px] border border-border bg-surface text-ink-2 text-[13px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
            onClick={onPrev}
          >
            <ChevronLeftIcon width="13" height="13" /> Read previous
          </button>
        ) : (
          <span />
        )}
        {onNext ? (
          <button
            className="inline-flex items-center gap-1.5 px-3.5 py-[9px] rounded-[10px] border border-border bg-surface text-ink-2 text-[13px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700 ml-auto"
            onClick={onNext}
          >
            {isLast ? 'Next module' : 'Read next'} <ChevronRightIcon width="13" height="13" />
          </button>
        ) : (
          onFinish && (
            <button
              className="inline-flex items-center gap-1.5 px-3.5 py-[9px] rounded-[10px] border border-border bg-surface text-ink-2 text-[13px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700 ml-auto"
              onClick={onFinish}
            >
              Finish module <ChevronRightIcon width="13" height="13" />
            </button>
          )
        )}
      </div>
    </>
  );
}
