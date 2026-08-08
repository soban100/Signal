import { useEffect } from 'react';
import { article, articleCollection, comments, faqs, popularThisWeek, tocItems } from '../data';
import { recordHistory } from '../utils/history';
import {
  AuthorCardMini,
  ArticleMeta,
  Callout,
  CodeBlock,
  CommentList,
  FaqList,
  RelatedList,
  ShareRow,
  TableOfContents,
} from '../components';

export default function Article() {
  useEffect(() => {
    recordHistory({ id: 'article-stale-cache', type: 'article', title: article.title });
  }, []);

  return (
    <div className="grid grid-cols-1 items-start gap-11 pt-[30px] lg:grid-cols-[200px_1fr_240px]">
      <TableOfContents
        items={tocItems}
        targets={[
          'sec-intro',
          'sec-h1',
          'sec-h2',
          'sec-h3',
          'sec-h4',
          'sec-faq',
        ]}
        progress={42}
      />

      <article>
        <span className="font-mono text-[10.5px] font-semibold tracking-[.03em] text-blue-700">{article.category}</span>
        <h1 className="font-display text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.12] tracking-[-.015em]" style={{ marginTop: 10 }}>
          {article.title}
        </h1>
        <ArticleMeta author={article.author} />
        <div className="relative mb-8 h-[320px] overflow-hidden rounded-l">
          <div
            className="ph"
            style={{
              background: 'linear-gradient(135deg,#1B2140,#0B0E1A 60%,#2A1B3D)',
              position: 'absolute',
              inset: 0,
            }}
          />
        </div>

        <div className="max-w-[680px] pt-[30px] text-[16px] leading-[1.85] text-ink">
          <p id="sec-intro" className="mb-[18px] scroll-mt-24 text-ink-2">
            <strong className="font-semibold text-ink">The setup is deceptively simple:</strong> a read-through cache sits in front of
            your database. On a miss, you read from the source of truth, write the value into the
            cache, and return it. It works flawlessly until two things happen at once — a write to
            the database and a cache refill for the same key — and now half your fleet is serving an
            answer that's already wrong.
          </p>

          <h2 id="sec-h1" className="mb-4 mt-10 scroll-mt-24 font-display text-[23px] font-semibold tracking-[-.01em]">Why the race happens</h2>
          <p className="mb-[18px] text-ink-2">
            The failure isn't in either operation individually. It's in the ordering between them. A
            refill that started before an update can finish — and write — after it, silently
            overwriting the correct value with a stale one. No error is thrown. Nothing looks broken.
            The cache is simply confident and incorrect.
          </p>

          <Callout type="warn" title="Common mistake">
            Adding a short TTL doesn't fix the race — it only shortens the window during which
            customers see the wrong price. The bug is still there.
          </Callout>

          <h2 id="sec-h2" className="mb-4 mt-10 scroll-mt-24 font-display text-[23px] font-semibold tracking-[-.01em]">Fix 1 — Lock on write</h2>
          <p className="mb-[18px] text-ink-2">
            The most direct fix is a per-key write lock: any write to the source of truth acquires a
            lock on that key, invalidates the cache entry, and releases the lock only after both have
            completed. Any refill that arrives mid-write blocks briefly rather than racing.
          </p>

          <CodeBlock filename="cache.ts" language="TypeScript">
            <span className="tok-kw">async function</span>{' '}
            <span className="tok-fn">writeThrough</span>(key, value) {'{'}
            {'\n'}  <span className="tok-kw">const</span> release ={' '}
            <span className="tok-kw">await</span> lock.acquire(key);
            {'\n'}  <span className="tok-kw">try</span> {'{'}
            {'\n'}    <span className="tok-kw">await</span> db.write(key, value);
            {'\n'}    <span className="tok-kw">await</span> cache.delete(key);{' '}
            <span className="tok-com">// invalidate, don't overwrite</span>
            {'\n'}  {'}'} <span className="tok-kw">finally</span> {'{'} release(); {'}'}
            {'\n'}
            {'}'}
          </CodeBlock>

          <h2 id="sec-h3" className="mb-4 mt-10 scroll-mt-24 font-display text-[23px] font-semibold tracking-[-.01em]">Fix 2 — Versioned keys</h2>
          <p className="mb-[18px] text-ink-2">
            If locking adds too much latency for your write path, attach a monotonic version to every
            cached value and reject any write whose version is older than what's already stored. This
            trades a small amount of memory for lock-free correctness.
          </p>

          <Callout type="tip" title="Worth knowing">
            Versioned keys also make your cache safe to warm from multiple regions at once, which a
            global lock cannot.
          </Callout>

          <h2 id="sec-h4" className="mb-4 mt-10 scroll-mt-24 font-display text-[23px] font-semibold tracking-[-.01em]">Which one to pick</h2>
          <ul className="mb-[18px] ml-5 text-ink-2">
            <li className="mb-2 leading-[1.7]">
              <strong className="font-semibold text-ink">Choose locking</strong> when writes are infrequent and correctness matters more
              than write latency.
            </li>
            <li className="mb-2 leading-[1.7]">
              <strong className="font-semibold text-ink">Choose versioning</strong> when you're multi-region, or writes are frequent
              enough that locking would create contention.
            </li>
            <li className="mb-2 leading-[1.7]">
              <strong className="font-semibold text-ink">Avoid</strong> relying on TTL alone — it hides the symptom, not the cause.
            </li>
          </ul>

          <div className="my-11 h-px bg-border-soft" />
          <span className="eyebrow scroll-mt-24" id="sec-faq" style={{ display: 'block', marginBottom: 16 }}>
            Frequently asked
          </span>
          <FaqList items={faqs} />
        </div>

        <ShareRow />

        <div className="my-11 h-px bg-border-soft" />
        <CommentList comments={comments} count={article.comments} />
      </article>

      <aside className="hidden flex-col gap-[30px] lg:flex">
        <RelatedList title="In this collection" items={articleCollection} />
        <AuthorCardMini
          name="Rhea Kapoor"
          bio="Staff Engineer, ex-Stripe · 214 solutions"
          avatarText="RK"
        />
        <RelatedList title="Popular this week" items={popularThisWeek} />
      </aside>
    </div>
  );
}
