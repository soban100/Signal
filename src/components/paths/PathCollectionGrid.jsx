import PathCollectionCard from './PathCollectionCard';

export default function PathCollectionGrid({ collections, onOpen }) {
  return (
    <div className="pt-[34px]">
      <div className="flex items-end justify-between gap-5 mb-[26px]">
        <h2 className="font-display text-[25px] font-semibold tracking-[-0.01em]">Learning paths</h2>
        <p>Pick a collection, then choose the module you'll read today</p>
      </div>
      <div className="grid grid-cols-3 gap-[18px] mt-5 lg:grid-cols-2 md:grid-cols-1">
        {collections.map((c) => (
          <PathCollectionCard key={c.id} collection={c} onClick={() => onOpen(c.id)} />
        ))}
      </div>
    </div>
  );
}
