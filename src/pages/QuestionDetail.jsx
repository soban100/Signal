import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { commQ } from '../data';
import { ChevronLeftIcon, QuestionCard, ReplyList } from '../components';

const hiddenQuestions = () => {
  try {
    return JSON.parse(localStorage.getItem('signal-admin-hidden-questions')) || [];
  } catch {
    return [];
  }
};

export default function QuestionDetail() {
  const { qid } = useParams();
  const navigate = useNavigate();
  const base = commQ.find((q) => q.id === qid) ?? commQ[0];
  const [replies, setReplies] = useState(base.replies);

  if (hiddenQuestions().includes(base.id)) return <Navigate to="/community" replace />;

  return (
    <>
      <button className="mt-[26px] inline-flex items-center gap-1.5 rounded-[9px] border border-border bg-surface px-3 py-[7px] font-body text-[12.5px] font-semibold text-ink-2 transition-colors hover:border-blue-600 hover:text-blue-700" onClick={() => navigate('/community')}>
        <ChevronLeftIcon width="14" height="14" /> Community
      </button>
      <div className="max-w-[820px]">
        <QuestionCard question={base} />
        <div className="my-11 h-px bg-border-soft" />
        <ReplyList
          replies={replies}
          bestIndex={base.best ? 0 : -1}
          onReply={(text) =>
            setReplies((r) => [
              ...r,
              { name: 'You', time: 'just now', v: 0, text },
            ])
          }
        />
      </div>
    </>
  );
}
