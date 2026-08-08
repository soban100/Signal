export default function Avatar({ initials, name, size, className, style, ...props }) {
  const text =
    initials ||
    (name
      ? name
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase()
      : '');
  return (
    <div
      className={className ? `w-8 h-8 rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan shrink-0 flex items-center justify-center text-white font-display font-bold text-xs ${className}` : 'w-8 h-8 rounded-full bg-linear-to-r from-blue-600 via-violet to-cyan shrink-0 flex items-center justify-center text-white font-display font-bold text-xs'}
      style={{
        ...(size ? { width: size, height: size, fontSize: Math.round(size * 0.3) } : {}),
        ...style,
      }}
      {...props}
    >
      {text}
    </div>
  );
}
