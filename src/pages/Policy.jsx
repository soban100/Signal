import { useParams } from 'react-router-dom';
import { policyDocs } from '../data';
import { PageHeader } from '../components';

const policyByRoute = { privacy: 'privacy', terms: 'terms', security: 'security' };

export default function Policy() {
  const { doc } = useParams();
  const key = policyByRoute[doc] || 'privacy';

  let current = null;
  try {
    current = JSON.parse(localStorage.getItem('signal-admin-policy'))?.[key];
  } catch {
    current = null;
  }
  const def = policyDocs[key];
  const title = current?.title ?? def.title;
  const updated = current?.updated ?? def.updated;
  const sections = current?.sections?.length ? current.sections : def.sections;

  return (
    <>
      <PageHeader title={title} desc={updated} />
      <div className="bg-surface border border-border rounded-m p-7 flex flex-col gap-7 mt-[18px] max-w-[760px]">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="font-display text-[17px] font-bold mb-2">{s.heading}</h2>
            <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-2)' }}>
              {s.body}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
