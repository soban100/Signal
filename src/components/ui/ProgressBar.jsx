export default function ProgressBar({ value, variant = 'mini', style }) {
  const cls =
    variant === 'bar'
      ? 'h-1 bg-border-soft rounded-[3px] mt-2 w-[140px] overflow-hidden [&_i]:block [&_i]:h-full [&_i]:bg-linear-to-r [&_i]:from-blue-600 [&_i]:via-violet [&_i]:to-cyan'
      : 'h-1.5 bg-border-soft rounded-[4px] overflow-hidden mb-4 [&_i]:block [&_i]:h-full [&_i]:bg-linear-to-r [&_i]:from-blue-600 [&_i]:via-violet [&_i]:to-cyan';
  return (
    <div className={cls} style={style}>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}
