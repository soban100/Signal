import Avatar from '../ui/Avatar';
import { IconButton } from '../ui/Button';
import { BookmarkSolidIcon, ShareIcon } from '../ui/Icons';

export default function ArticleMeta({ author, onSave, onShare }) {
  return (
    <div className="mt-[22px] flex items-center gap-[14px] border-b border-border-soft pb-[26px]">
      <Avatar initials={author.initials} />
      <div>
        <div className="text-[13.5px] font-semibold">{author.name}</div>
        <div className="mt-px text-[12px] text-ink-3">{author.meta}</div>
      </div>
      <div className="ml-auto flex gap-2">
        <IconButton label="Save article" onClick={onSave}>
          <BookmarkSolidIcon width="17" height="17" />
        </IconButton>
        <IconButton label="Share article" onClick={onShare}>
          <ShareIcon width="17" height="17" />
        </IconButton>
      </div>
    </div>
  );
}
