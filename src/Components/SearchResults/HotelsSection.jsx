import { useState } from "react";
import HotelCard from "./HotelCard";
import Pagination from "./Pagination";
import hotels from "../../data/hotels";

export default function HotelsSection({ onViewDetails }) {
  const [showFilter, setShowFilter] = useState(false);
  const [minimumRating, setMinimumRating] = useState("All");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredHotels = hotels.filter(function (hotel) {
    const matchesRating = minimumRating === "All" || Number(hotel.rate) >= Number(minimumRating);
    const matchesPrice = maximumPrice === "" || hotel.price <= Number(maximumPrice);

    return matchesRating && matchesPrice;
  });

  const totalPages = Math.ceil(filteredHotels.length / itemsPerPage);
  const visibleHotels = filteredHotels.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  function updateMinimumRating(value) { setMinimumRating(value); setCurrentPage(1); }
  function updateMaximumPrice(value) { setMaximumPrice(value); setCurrentPage(1); }

  return (
    <section className="mt-6 w-full min-w-0 rounded-md bg-white shadow-sm shadow-gray-400">
      <div className="relative flex items-center justify-between p-3 max-sm:gap-2 max-sm:p-2">
        <h2 className="text-[17px] font-semibold max-sm:text-sm">🏨 Hotels ({filteredHotels.length})</h2>
        <button type="button" onClick={function () { setShowFilter(!showFilter); }} className="flex items-center gap-2 rounded-md border px-3 py-1 text-sm font-medium duration-300 hover:bg-blue-800 hover:text-white max-sm:shrink-0 max-sm:px-2 max-sm:text-xs">
          🔍 Filter
        </button>

        {showFilter && (
          <div className="absolute right-3 top-14 z-40 grid w-[min(340px,calc(100vw-1.5rem))] grid-cols-2 gap-4 rounded-md border bg-white p-4 shadow-lg max-sm:right-2 max-sm:grid-cols-1 max-sm:gap-3 max-sm:p-4">
            <label className="col-span-2 text-sm font-medium max-sm:col-span-1">Minimum Rating
              <select value={minimumRating} onChange={function (event) { updateMinimumRating(event.target.value); }} className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800">
                <option value="All">All ratings</option>
                <option value="8">8.0+</option>
                <option value="8.5">8.5+</option>
                <option value="9">9.0+</option>
              </select>
            </label>
            <label className="col-span-2 text-sm font-medium max-sm:col-span-1">Maximum Price / Night
              <input type="number" min="0" value={maximumPrice} onChange={function (event) { updateMaximumPrice(event.target.value); }} placeholder="Any price" className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800" />
            </label>
            <button type="button" onClick={function () { setMinimumRating("All"); setMaximumPrice(""); setCurrentPage(1); }} className="col-span-2 rounded-md border border-blue-800 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-800 hover:text-white">Clear filters</button>
          </div>
        )}
      </div>

      {visibleHotels.length > 0 ? visibleHotels.map(function (hotel) {
        return <HotelCard key={hotel.id} {...hotel} onViewDetails={onViewDetails} />;
      }) : <p className="border-t p-8 text-center text-sm text-gray-500">No hotels match these filters.</p>}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </section>
  );
}