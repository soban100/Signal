import { useState } from 'react';

export default function Newsletter({
  title = 'One good idea a week. No noise.',
  description = 'Join 82,000 readers getting the sharpest solution of the week, straight to their inbox.',
  placeholder = 'you@company.com',
  cta = 'Subscribe',
  onSubscribe,
}) {
  const [email, setEmail] = useState('');

  const submit = () => {
    onSubscribe?.(email);
    setEmail('');
  };

  return (
    <div className="newsletter">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="flex gap-2 max-w-[400px] mx-auto relative">
        <input
          placeholder={placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          className="flex-1 px-4 py-3 rounded-[11px] border border-white/20 bg-white/10 text-white text-[13.5px] font-inherit placeholder:text-white/50"
        />
        <button className="px-5 py-3 rounded-[11px] bg-linear-to-r from-blue-600 via-violet to-cyan text-white font-semibold text-[13.5px] whitespace-nowrap" onClick={submit}>{cta}</button>
      </div>
    </div>
  );
}
