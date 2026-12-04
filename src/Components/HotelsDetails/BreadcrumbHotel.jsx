export default function BreadcrumbHotel({ onBack, hotel }) {
  return (
    <nav className="flex items-center gap-3 mt-5 text-1xl font-medium flex-wrap">
      <button
        onClick={onBack}
        className="font-bold flex items-center gap-2 text-black hover:text-blue-800 duration-300"
      >
         Back to results
      </button>

      <span className="text-black text-3xl font-bold">›</span>

      <span className="text-blue-800 font-bold">
        {hotel?.name || "Address Downtown Dubai"}
      </span>
    </nav>
  );
}