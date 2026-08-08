export default function Chip({ className, children, ...props }) {
  return (
    <button className={`px-3.5 py-[7px] rounded-full bg-surface border border-border text-[12.5px] text-ink-2 font-medium transition-[transform,border-color,background-color,color] ease-out duration-200 hover:border-blue-600 hover:text-blue-700 active:scale-95 active:duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/40${className ? ` ${className}` : ''}`} {...props}>
      {children}
    </button>
  );
}
