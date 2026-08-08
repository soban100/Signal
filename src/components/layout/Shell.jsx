export default function Shell({ railOpen, children }) {
  return (
    <div
      className={`grid min-h-screen transition-[grid-template-columns] duration-300 ease-in-out max-md:grid-cols-1 ${
        railOpen ? 'grid-cols-[236px_1fr]' : 'grid-cols-[76px_1fr]'
      }`}
    >
      {children}
    </div>
  );
}
