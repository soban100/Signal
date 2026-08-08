export default function PageHeader({ title, desc, action }) {
  return (
    <div className="flex items-center justify-between pt-8 pb-6 gap-5">
      <div>
        <h1 className="font-display text-[30px] font-semibold tracking-[-.01em]">{title}</h1>
        {desc && (
          <div className="text-ink-3 text-[13.5px] mt-1.5">
            {desc}
          </div>
        )}
      </div>
      {action}
    </div>
  );
}
