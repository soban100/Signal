export default function Callout({ type = 'warn', title, children }) {
  return (
    <div
      className={`my-[26px] flex gap-3 rounded-[14px] border px-[18px] py-4 text-[14px] leading-[1.6] ${type === 'tip' ? 'border-success/30 bg-success-bg' : 'border-warning/30 bg-warning-bg'}`}
    >
      <div>
        <b
          className={`mb-1 block font-mono text-[12.5px] uppercase tracking-[.04em] ${type === 'tip' ? 'text-success' : 'text-warning'}`}
        >
          {title}
        </b>
        {children}
      </div>
    </div>
  );
}
