import { useState } from 'react';
import { authors } from '../../data';
import { read, SaveBar, Section, write } from './adminUtils.jsx';

const USER_SEED = [
  { id: 'maya', name: 'Maya Jensen', role: 'Admin', banned: false },
  ...authors.map((a) => ({ id: a.n, name: a.n, role: 'Member', banned: false })),
];

const ROLES = ['Member', 'Moderator', 'Admin'];

export default function UsersAdmin() {
  const [users, setUsers] = useState(() => read('users', USER_SEED));

  return (
    <>
      <div className="flex flex-col gap-1 mb-6">
        <h1 className="font-display text-[24px] font-bold">User Management</h1>
        <p className="text-[13.5px]" style={{ color: 'var(--ink-3)' }}>
          Assign roles and moderate accounts.
        </p>
      </div>

      <Section title={`Users (${users.length})`}>
        <div className="flex flex-col divide-y divide-border-soft border-y border-border-soft">
          {users.map((u) => (
            <div key={u.id} className="flex items-center gap-3 py-3">
              <span className="w-8 h-8 rounded-s bg-border-soft flex items-center justify-center text-[11px] font-semibold shrink-0">
                {u.name.split(' ').map((x) => x[0]).slice(0, 2).join('')}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-[13.5px] font-semibold truncate">{u.name}</div>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-s bg-border-soft">
                {ROLES.map((r) => (
                  <button
                    key={r}
                    className={`px-2.5 py-1 rounded-s text-[11.5px] transition-colors duration-150${u.role === r ? ' bg-surface text-ink shadow-s font-semibold' : ' text-ink-3'}`}
                    onClick={() => setUsers((l) => l.map((x) => (x.id === u.id ? { ...x, role: r } : x)))}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <button
                className={`px-2.5 py-1.5 rounded-s text-[11.5px] font-semibold transition-colors duration-150${u.banned ? ' bg-danger-bg text-danger' : ' bg-border-soft text-ink-3'}`}
                onClick={() => setUsers((l) => l.map((x) => (x.id === u.id ? { ...x, banned: !x.banned } : x)))}
              >
                {u.banned ? 'Banned' : 'Active'}
              </button>
            </div>
          ))}
        </div>
        <SaveBar onSave={() => write('users', users)} />
      </Section>
    </>
  );
}
