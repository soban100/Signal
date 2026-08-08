import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

export function AuthorMini({ name, role, avatarText, onFollow }) {
  return (
    <div className="bg-surface border border-border rounded-m px-4 py-5 text-center transition-transform duration-150 hover:-translate-y-[3px] hover:shadow-m">
      <Avatar initials={avatarText} size={52} style={{ margin: '0 auto 12px' }} />
      <h5 className="text-[13.5px] font-semibold">{name}</h5>
      <p className="text-[11.5px] text-ink-3 mt-0.5">{role}</p>
      <button className="mt-3 text-[11.5px] font-semibold py-1.5 rounded-[8px] border border-border w-full block hover:border-blue-600 hover:text-blue-700" onClick={onFollow}>
        + Follow
      </button>
    </div>
  );
}

export function AuthorCardMini({ name, bio, avatarText, onFollow }) {
  return (
    <div className="border border-border rounded-[14px] px-4 py-[22px] text-center">
      <Avatar initials={avatarText} size={54} style={{ margin: '0 auto 12px' }} />
      <h5 className="text-sm font-semibold font-body text-ink mb-0.5">{name}</h5>
      <p className="text-[11.5px] text-ink-3 mb-3.5">{bio}</p>
      <Button style={{ width: '100%', justifyContent: 'center' }} onClick={onFollow}>
        Follow
      </Button>
    </div>
  );
}
