import { ArrowLeft, Send } from 'lucide-react';
import StatusPill from './ui/StatusPill';
import WordCounter from './ui/WordCounter';

export default function EditorTopbar({
  status,
  words,
  chars,
  showCount = true,
  onBack,
  onPublish,
  publishLabel = 'Publish',
  secondary,
  onSecondary,
}) {
  return (
    <div className="sticky top-0 z-30 flex items-center gap-2 px-4 py-3 bg-bg border-b border-border">
      <button className="inline-flex items-center justify-center w-9 h-9 rounded-s text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink" onClick={onBack} aria-label="Back">
        <ArrowLeft size="16" />
      </button>
      <StatusPill status={status} />
      {showCount && (
        <span className="hidden sm:block">
          <WordCounter words={words} chars={chars} />
        </span>
      )}
      {secondary && onSecondary && (
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-s text-[13px] text-ink-2 transition-colors duration-150 hover:bg-border-soft hover:text-ink" onClick={onSecondary}>
          {secondary}
        </button>
      )}
      <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-s bg-blue-600 text-white text-[13px] font-semibold transition-colors duration-150 hover:bg-blue-700 ml-auto" onClick={onPublish}>
        <Send size="14" /> {publishLabel}
      </button>
    </div>
  );
}