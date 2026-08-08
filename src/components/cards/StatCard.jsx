export default function StatCard({ label, value, delta, color, icon }) {
  return (
    <div className="bg-surface border border-border rounded-[16px] p-5 transition-[transform,box-shadow] ease-out duration-200 hover:-translate-y-[3px] hover:shadow-m">
      <div className="flex justify-between items-start">
        <div className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center transition-transform duration-200 group-hover:scale-110" style={{ background: color + '1a', fontSize: 16 }}>
          {icon}
        </div>
        <span className="text-[11px] font-semibold px-2 py-[3px] rounded-full flex items-center gap-[3px] text-success bg-success-bg animate-[popIn_.3s_ease]">↑ {delta}</span>
      </div>
      <b className="font-display text-[26px] block mt-3.5">{value}</b>
      <span className="text-xs text-ink-3">{label}</span>
    </div>
  );
}
