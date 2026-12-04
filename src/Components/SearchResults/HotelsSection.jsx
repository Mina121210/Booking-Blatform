import { useState } from "react";
import HotelCard from "./HotelCard";
import Pagination from "./Pagination";
import hotels from "../../data/hotels";

export default function HotelsSection({ onViewDetails }) {
  const [showFilter, setShowFilter] = useState(false);
  const [minimumRating, setMinimumRating] = useState("All");
  const [country, setCountry] = useState("All");
  const [minimumPrice, setMinimumPrice] = useState("");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredHotels = hotels.filter(function (hotel) {
    const matchesRating = minimumRating === "All" || Number(hotel.rate) >= Number(minimumRating);
    const matchesCountry = country === "All" || hotel.country === country;
    const matchesMinimumPrice = minimumPrice === "" || hotel.price >= Number(minimumPrice);
    const matchesMaximumPrice = maximumPrice === "" || hotel.price <= Number(maximumPrice);

    return matchesRating && matchesCountry && matchesMinimumPrice && matchesMaximumPrice;
  });

  const totalPages = Math.ceil(filteredHotels.length / itemsPerPage);
  const visibleHotels = filteredHotels.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  function updateMinimumRating(value) { setMinimumRating(value); setCurrentPage(1); }
  function updateCountry(value) { setCountry(value); setCurrentPage(1); }
  function updateMinimumPrice(value) { setMinimumPrice(value); setCurrentPage(1); }
  function updateMaximumPrice(value) { setMaximumPrice(value); setCurrentPage(1); }

  return (
    <section className="mt-6 w-full min-w-0 rounded-md bg-white shadow-sm shadow-gray-400">
      <div className="relative flex items-center justify-between p-3 max-sm:gap-2 max-sm:p-2">
        <h2 className="text-[17px] font-semibold max-sm:text-sm">🏨 Hotels ({filteredHotels.length})</h2>
        <button type="button" onClick={function () { setShowFilter(!showFilter); }} className="flex items-center gap-2 rounded-md border px-3 py-1 text-sm font-medium duration-300 hover:bg-blue-800 hover:text-white max-sm:shrink-0 max-sm:px-2 max-sm:text-xs">
          🔍 Filter
        </button>

        {showFilter && (
          <div className="absolute left-2 right-2 top-14 z-40 grid w-auto min-w-0 grid-cols-2 gap-x-3 gap-y-3 rounded-md border-2 border-blue-800 bg-white p-3 shadow-lg sm:left-auto sm:right-3 sm:w-[340px] sm:gap-4 sm:p-4">
            <label className="min-w-0 text-xs font-medium text-gray-700 sm:text-sm">Minimum Rating
              <select value={minimumRating} onChange={function (event) { updateMinimumRating(event.target.value); }} className="mt-1 box-border w-full min-w-0 rounded-md border border-blue-800 bg-white px-2 py-2 text-xs outline-none focus:border-blue-800 sm:px-3 sm:py-2.5 sm:text-sm">
                <option value="All">All ratings</option><option value="8">8.0+</option><option value="8.5">8.5+</option><option value="9">9.0+</option>
              </select>
            </label>
            <label className="min-w-0 text-xs font-medium text-gray-700 sm:text-sm">Country
              <select value={country} onChange={function (event) { updateCountry(event.target.value); }} className="mt-1 box-border w-full min-w-0 rounded-md border border-blue-800 bg-white px-2 py-2 text-xs outline-none focus:border-blue-800 sm:px-3 sm:py-2.5 sm:text-sm">
                <option value="All">All countries</option>
                {Array.from(new Set(hotels.map(function (hotel) { return hotel.country; }))).map(function (name) { return <option key={name} value={name}>{name}</option>; })}
              </select>
            </label>
            <label className="min-w-0 text-xs font-medium text-gray-700 sm:text-sm">Minimum Price / Night
              <input type="number" min="0" value={minimumPrice} onChange={function (event) { updateMinimumPrice(event.target.value); }} placeholder="Any price" className="mt-1 box-border w-full min-w-0 rounded-md border border-blue-800 bg-white px-2 py-2 text-xs outline-none focus:border-blue-800 sm:px-3 sm:py-2.5 sm:text-sm" />
            </label>
            <label className="min-w-0 text-xs font-medium text-gray-700 sm:text-sm">Maximum Price / Night
              <input type="number" min="0" value={maximumPrice} onChange={function (event) { updateMaximumPrice(event.target.value); }} placeholder="Any price" className="mt-1 box-border w-full min-w-0 rounded-md border border-blue-800 bg-white px-2 py-2 text-xs outline-none focus:border-blue-800 sm:px-3 sm:py-2.5 sm:text-sm" />
            </label>
            <button type="button" onClick={function () { setMinimumRating("All"); setCountry("All"); setMinimumPrice(""); setMaximumPrice(""); setCurrentPage(1); }} className="col-span-2 w-full rounded-md border border-blue-800 py-2 text-xs font-semibold text-blue-800 transition hover:bg-blue-800 hover:text-white sm:py-2.5 sm:text-sm">Clear filters</button>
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