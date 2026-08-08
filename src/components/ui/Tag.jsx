export default function Tag({ className, style, onClick, children }) {
  return (
    <span
      className={`font-mono text-[10.5px] px-2.5 py-1 rounded-full bg-border-soft text-ink-2 font-medium transition-[transform,color,background-color] ease-out duration-150 hover:text-blue-700 hover:bg-blue-50 active:scale-95 active:duration-75${className ? ` ${className}` : ''}`}
      style={{ ...style, ...(onClick ? { cursor: 'pointer' } : {}) }}
      onClick={onClick}
    >
      {children}
    </span>
  );
}
