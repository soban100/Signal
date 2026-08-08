export default function WordCounter({ words = 0, chars = 0 }) {
  return (
    <span className="flex items-center gap-2 text-[12px] text-ink-3 ml-auto [&_i]:block [&_i]:w-px [&_i]:h-3.5 [&_i]:bg-border">
      <span>{words} words</span>
      <i />
      <span>{chars} characters</span>
    </span>
  );
}
