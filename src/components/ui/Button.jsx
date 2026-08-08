export default function Button({ variant, className, style, children, ...props }) {
  const cls = [
    'inline-flex items-center gap-[7px] py-[9px] px-4 rounded-[10px] bg-ink text-bg text-[13px] font-semibold whitespace-nowrap transition-[transform,box-shadow] ease-out duration-150 hover:-translate-y-px hover:shadow-m hover:duration-200 active:translate-y-px active:scale-[.97] active:duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
    variant === 'grad' && 'bg-linear-to-r from-blue-600 via-violet to-cyan text-white',
    className,
  ].filter(Boolean).join(' ');
  return (
    <button className={cls} style={style} {...props}>
      {children}
    </button>
  );
}

export function IconButton({ label, className, children, ...props }) {
  return (
    <button className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center text-ink-2 relative transition-[transform,background-color,border-color] ease-out duration-150 hover:bg-surface hover:border hover:border-border hover:text-ink active:scale-95 active:duration-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg [&>svg]:w-[18px] [&>svg]:h-[18px]${className ? ` ${className}` : ''}`} aria-label={label} {...props}>
      {children}
    </button>
  );
}
