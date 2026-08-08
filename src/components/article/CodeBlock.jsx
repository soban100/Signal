export default function CodeBlock({ filename = 'file.ts', language, children }) {
  return (
    <div className="my-[26px] overflow-hidden rounded-[14px] border border-[#22252F] bg-[#0d0f16]">
      <div className="flex items-center justify-between border-b border-[#22252F] px-4 py-2.5">
        <span className="font-mono text-[11.5px] text-[#8a8da0]">{filename}</span>
        {language && <span className="font-mono text-[11.5px] text-[#8a8da0]">{language}</span>}
      </div>
      <pre className="overflow-x-auto px-5 py-[18px] font-mono text-[13px] leading-[1.7] text-[#d6d9e8]">{children}</pre>
    </div>
  );
}
