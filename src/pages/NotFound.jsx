import { useNavigate } from 'react-router-dom';
import { Button, PageHeader } from '../components';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center text-center py-20 gap-2">
      <PageHeader title="Page not found" desc="404 — the page you are looking for doesn't exist or has moved." />
      <p className="font-display text-[120px] leading-none font-bold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-violet to-cyan">
        404
      </p>
      <p className="text-[14px] max-w-[380px] mt-2" style={{ color: 'var(--ink-2)' }}>
        The link is broken, the page was moved, or it never existed. Nothing was lost on your side.
      </p>
      <div className="mt-6">
        <Button variant="grad" onClick={() => navigate('/')}>
          Back to home
        </Button>
      </div>
    </div>
  );
}
