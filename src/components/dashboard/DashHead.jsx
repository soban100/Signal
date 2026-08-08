import Button from '../ui/Button';
import { SunIcon } from '../ui/Icons';

export default function DashHead({ title, dark, onToggleDark }) {
  return (
    <div className="flex justify-between items-center py-8 pb-[26px]">
      <h1 className="font-display text-[28px] font-semibold">{title}</h1>
      <Button onClick={onToggleDark}>
        <SunIcon width="14" height="14" /> {dark ? 'Light mode' : 'Dark mode'}
      </Button>
    </div>
  );
}
