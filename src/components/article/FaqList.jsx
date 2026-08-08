import { useState } from 'react';

export function FaqItem({ item, open, onToggle }) {
  return (
    <div className={`faq-item${open ? ' open' : ''}`} onClick={onToggle}>
      <div className="faq-q">
        {item.q} <span>{open ? '−' : '+'}</span>
      </div>
      <div className="faq-a">{item.a}</div>
    </div>
  );
}

export default function FaqList({ items, defaultOpen = 0, onToggle }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  const toggle = (i) => {
    const next = i === openIndex ? -1 : i;
    setOpenIndex(next);
    onToggle?.(next);
  };

  return (
    <>
      {items.map((item, i) => (
        <FaqItem key={item.q} item={item} open={openIndex === i} onToggle={() => toggle(i)} />
      ))}
    </>
  );
}
