import { ChevronLeftIcon } from '../ui/Icons';
import PathHero from './PathHero';
import Roadmap from './Roadmap';

export default function CollectionView({ collection, selectedModule, onSelectModule, onBack }) {
  return (
    <>
      <button
        className="inline-flex items-center gap-1.5 mt-[26px] px-3 py-[7px] rounded-[9px] border border-border bg-surface text-ink-2 text-[12.5px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
        onClick={onBack}
      >
        <ChevronLeftIcon width="14" height="14" /> All learning paths
      </button>
      <PathHero
        eyebrow={collection.eyebrow}
        title={collection.title}
        description={collection.description}
        stats={collection.stats}
        percent={collection.percent}
      />
      <Roadmap items={collection.modules} selected={selectedModule} onSelect={onSelectModule} />
    </>
  );
}
