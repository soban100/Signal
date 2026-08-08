import { useRef, useState } from 'react';
import { ImagePlus, Upload, X } from 'lucide-react';

export default function TitleInput({ value, onChange }) {
  const ref = useRef(null);

  const resize = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px';
  };

  return (
    <textarea
      ref={ref}
      className="w-full border-none bg-transparent outline-none font-display text-[28px] font-bold leading-tight text-ink placeholder:text-ink-3 resize-none overflow-hidden"
      rows={1}
      placeholder="Write an inspiring title…"
      value={value}
      onChange={(e) => {
        onChange(e.target.value);
        resize();
      }}
    />
  );
}

export function CoverUpload({ value, onChange }) {
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);

  const pick = () => inputRef.current?.click();

  const read = (file) => {
    if (!file || !file.type?.startsWith('image/')) return;
    onChange(URL.createObjectURL(file));
  };

  return (
    <div
      className={`relative w-full rounded-l border-2 border-dashed border-border bg-surface-2 transition-colors duration-150 cursor-pointer overflow-hidden flex items-center justify-center [&_img]:w-full [&_img]:h-[200px] [&_img]:object-cover${drag ? ' border-blue-600 bg-blue-50' : ''}`}
      onClick={pick}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        read(e.dataTransfer.files?.[0]);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => read(e.target.files?.[0])}
      />
      {value ? (
        <>
          <img src={value} alt="Cover" />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-s bg-surface/90 text-[12.5px] font-medium text-ink transition-colors duration-150 hover:bg-border-soft"
              onClick={(e) => {
                e.stopPropagation();
                pick();
              }}
            >
              <Upload size="14" /> Change
            </button>
            <button
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-s bg-surface/90 text-[12.5px] font-medium text-ink transition-colors duration-150 hover:bg-border-soft"
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
            >
              <X size="14" /> Remove
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-1.5 py-12 text-ink-3 [&_b]:text-sm [&_b]:font-semibold [&_b]:text-ink [&_span]:text-[12.5px]">
          <ImagePlus size="22" />
          <b>Add a cover image</b>
          <span>Click to browse or drag &amp; drop</span>
        </div>
      )}
    </div>
  );
}