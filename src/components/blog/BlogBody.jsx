import { ph } from '../../data';
import Callout from '../article/Callout';
import CodeBlock from '../article/CodeBlock';

export default function BlogBody({ blocks }) {
  let h2 = 0;
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h2':
        return (
          <h2 key={i} id={`sec-h${h2++}`} dangerouslySetInnerHTML={{ __html: b.text }} />
        );
      case 'p':
        return (
          <p key={i} id={i === 0 ? 'sec-intro' : undefined} dangerouslySetInnerHTML={{ __html: b.html }} />
        );
      case 'callout':
        return (
          <Callout key={i} type={b.type} title={b.title}>
            {b.text}
          </Callout>
        );
      case 'ul':
        return (
          <ul key={i}>
            {b.items.map((item, j) => (
              <li key={j} dangerouslySetInnerHTML={{ __html: item }} />
            ))}
          </ul>
        );
      case 'code':
        return (
          <CodeBlock key={i} filename={b.filename} language={b.lang}>
            {b.lines.map((segs, j) => (
              <span key={j}>
                {segs.map(([cls, text], k) =>
                  cls === 'n' ? '\n' : (
                    <span key={k} className={`tok-${cls}`}>
                      {text}
                    </span>
                  )
                )}
              </span>
            ))}
          </CodeBlock>
        );
      default:
        return null;
    }
  });
}
