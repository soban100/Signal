export default function FilterBar({ options, active, onChange, className }) {
  return (
    <div className={`flex gap-2 flex-wrap pb-6 items-center${className ? ` ${className}` : ''}`}>
      {options.map((option) => (
        <span
          key={option}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border bg-surface text-[12.5px] font-medium text-ink-2 transition-[transform,border-color,background-color] ease-out duration-150 hover:border-ink-3 active:scale-95 active:duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40 cursor-pointer${
            active === option ? ' bg-blue-600 text-white border-blue-600 hover:border-blue-600 animate-[popIn_.18s_ease]' : ''
          }`}
          onClick={() => onChange?.(option)}
        >
          {option}
        </span>
      ))}
    </div>
  );
}
