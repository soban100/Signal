import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { commPills, commQ, topTags } from '../data';
import {
  Button,
  FilterBar,
  PageHeader,
  QuestionCard,
  QuestionComposer,
  TopTags,
  TrendingDiscussions,
} from '../components';

const hiddenQuestions = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-hidden-questions')) || [];
  } catch {
    return [];
  }
};

export default function Community() {
  const navigate = useNavigate();
  const [active, setActive] = useState('All');
  const [showAsk, setShowAsk] = useState(false);
  const [questions, setQuestions] = useState(() =>
    commQ.filter((q) => !hiddenQuestions().includes(q.id)),
  );

  const shown = questions.filter((q) => {
    if (active === 'Unanswered') return q.best === 0;
    return active === 'All' || q.tags.includes(active.toLowerCase());
  });

  const ask = (q) => {
    setQuestions((list) => [
      {
        id: 'q-' + Date.now(),
        t: q.title,
        b: q.body,
        tags: q.tags,
        v: 0,
        r: 0,
        best: 0,
        time: 'just now',
        replies: [],
      },
      ...list,
    ]);
    setShowAsk(false);
  };

  return (
    <>
      <PageHeader
        title="Community"
        desc="Ask a question. Earn points for the best answer."
        action={<Button variant="grad" onClick={() => setShowAsk((s) => !s)}>+ Ask a question</Button>}
      />
      {showAsk && <QuestionComposer onAsk={ask} onCancel={() => setShowAsk(false)} />}
      <FilterBar options={commPills} active={active} onChange={setActive} />
      <div className="grid grid-cols-1 gap-[30px] pt-7 lg:grid-cols-[1fr_260px]">
        <div>
          {shown.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              onClick={() => navigate(`/community/${q.id}`)}
            />
          ))}
        </div>
        <aside>
          <TrendingDiscussions items={questions} />
          <TopTags tags={topTags} onSelect={(t) => setActive(t)} />
        </aside>
      </div>
    </>
  );
}
