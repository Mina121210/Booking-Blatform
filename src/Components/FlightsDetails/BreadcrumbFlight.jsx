export default function BreadcrumbFlight({ onBack }) {
  return (
    <nav className="flex ml-0 items-center gap-3 text-1xl font-medium mb-1 flex-wrap m-6">
      <button
        onClick={onBack}
        className="font-bold flex items-center gap-2 text-black hover:text-blue-800 duration-300"
      >
         Back to results
      </button>

      <span className="text-black text-3xl font-bold">›</span>

      <span className="text-blue-900 font-bold">Cairo to Dubai</span>
    </nav>
  );
}