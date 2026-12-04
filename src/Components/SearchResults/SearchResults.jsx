function formatDate(dateValue) {
  if (!dateValue) {
    return "Not selected";
  }

  const date = new Date(`${dateValue}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function SearchResults({ searchData, onEditSearch, onBack }) {
  const data = searchData || {};

  return (
    <div>
      <nav className="mb-5 flex flex-wrap items-center gap-3 pl-1 text-base font-medium">
        <button type="button" onClick={onBack} className="flex items-center gap-2 font-bold text-black duration-300 hover:text-blue-800">
          Back to Home
        </button>
        <span className="text-3xl font-bold text-black">›</span>
        <span className="font-bold text-blue-900">Search Results</span>
      </nav>

      <section className="mt-4 rounded-md bg-white p-4 shadow-sm shadow-gray-400">
        <div className="grid grid-cols-2 items-center gap-6 md:grid-cols-2 lg:grid-cols-6">
          <SummaryItem icon="✈" label="FROM" value={data.from} />
          <SummaryItem icon="📍" label="TO" value={data.to} />
          <SummaryItem icon="📅" label="CHECK IN" value={formatDate(data.checkIn)} />
          <SummaryItem icon="📆" label="CHECK OUT" value={formatDate(data.checkOut)} />
          <SummaryItem icon="👤" label="TRAVELERS" value={`${data.travelers || 1} Travelers`} />
          <button type="button" onClick={onEditSearch} className="w-full rounded-md border border-blue-800 p-2 font-bold text-blue-800 transition-transform duration-300 hover:bg-blue-800 hover:text-white active:scale-95">
            ✏ Edit Search
          </button>
        </div>
      </section>
    </div>
  );
}

function SummaryItem({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-2xl">{icon}</div>
      <div className="min-w-0">
        <p className="text-[13px] font-bold text-blue-800">{label}</p>
        <p className="truncate text-[11px] font-semibold">{value || "—"}</p>
      </div>
    </div>
  );
}