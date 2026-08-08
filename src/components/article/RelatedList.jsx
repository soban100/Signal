export default function RelatedList({ title, items, onClick }) {
  return (
    <div className="rounded-[14px] border border-border p-4">
      <h5 className="mb-3.5 font-mono text-[12px] font-medium uppercase tracking-[.05em] text-ink-3">{title}</h5>
      {items.map((item) => (
        <div className="flex items-start gap-2.5 py-[9px]" key={item.text} onClick={onClick}>
          <span className="shrink-0 pt-px font-mono text-[11px] text-ink-3">{item.n}</span>
          <p className="text-[12.5px] font-medium leading-[1.5]">{item.text}</p>
        </div>
      ))}
    </div>
  );
}
