import { ChevronLeftIcon } from '../ui/Icons';
import PageHeader from '../explore/PageHeader';
import SolutionCard from '../cards/SolutionCard';

export default function CollectionArticles({ collection, onBack, onOpenPost }) {
  return (
    <>
      <button
        className="inline-flex items-center gap-1.5 mt-[26px] px-3 py-[7px] rounded-[9px] border border-border bg-surface text-ink-2 text-[12.5px] font-semibold font-body transition-colors duration-150 hover:border-blue-600 hover:text-blue-700"
        onClick={onBack}
      >
        <ChevronLeftIcon width="14" height="14" /> Collections
      </button>
      <PageHeader title={collection.t} desc={collection.d} />
      <div className="grid grid-cols-3 gap-[18px] pb-10 lg:grid-cols-2 md:grid-cols-1">
        {collection.articles.map((a, i) => (
          <SolutionCard
            key={a.id + i}
            solution={a}
            index={i}
            onClick={() => onOpenPost?.(a.id)}
          />
        ))}
      </div>
    </>
  );
}
