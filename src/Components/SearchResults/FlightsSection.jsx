import { useState } from "react";
import FlightCard from "./FlightCard";
import Pagination from "./Pagination";
import flights from "../../data/flights";

export default function FlightsSection({ onViewDetails, searchData }) {
  const [showFilter, setShowFilter] = useState(false);
  const [airline, setAirline] = useState("All");
  const [stops, setStops] = useState("All");
  const [maximumPrice, setMaximumPrice] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  function getAirportCode(value, fallback) {
    const match = value ? value.match(/\(([A-Z]{3})\)/) : null;
    return match ? match[1] : fallback;
  }

  const routeFrom = getAirportCode(searchData?.from, "CAI");
  const routeTo = getAirportCode(searchData?.to, "DXB");

  const filteredFlights = flights.filter(function (flight) {
    const matchesAirline = airline === "All" || flight.airline === airline;
    const matchesStops = stops === "All" || flight.stop === stops;
    const matchesPrice = maximumPrice === "" || flight.price <= Number(maximumPrice);

    return matchesAirline && matchesStops && matchesPrice;
  });

  const totalPages = Math.ceil(filteredFlights.length / itemsPerPage);
  const visibleFlights = filteredFlights.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  function updateAirline(value) { setAirline(value); setCurrentPage(1); }
  function updateStops(value) { setStops(value); setCurrentPage(1); }
  function updateMaximumPrice(value) { setMaximumPrice(value); setCurrentPage(1); }

  return (
    <section className="mt-6 w-full min-w-0 rounded-md bg-white shadow-sm shadow-gray-400">
      <div className="relative flex items-center justify-between p-3 max-sm:gap-2 max-sm:p-2">
        <h2 className="text-[17px] font-semibold max-sm:text-sm">✈ Flights ({filteredFlights.length})</h2>
        <button type="button" onClick={function () { setShowFilter(!showFilter); }} className="flex items-center gap-2 rounded-md border px-3 py-1 text-sm font-medium duration-300 hover:bg-blue-800 hover:text-white max-sm:shrink-0 max-sm:px-2 max-sm:text-xs">
          🔍 Filter
        </button>

        {showFilter && (
          <div className="absolute right-3 top-14 z-40 grid w-[min(360px,calc(100vw-1.5rem))] grid-cols-2 gap-4 rounded-md border bg-white p-4 shadow-lg max-sm:right-2 max-sm:grid-cols-1 max-sm:gap-3 max-sm:p-4">
            <label className="text-sm font-medium">Airline
              <select value={airline} onChange={function (event) { updateAirline(event.target.value); }} className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800">
                <option value="All">All</option>
                {Array.from(new Set(flights.map(function (flight) { return flight.airline; }))).map(function (name) { return <option key={name} value={name}>{name}</option>; })}
              </select>
            </label>
            <label className="text-sm font-medium">Stops
              <select value={stops} onChange={function (event) { updateStops(event.target.value); }} className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800">
                <option value="All">All</option>
                <option value="Non-stop">Non-stop</option>
                <option value="1 Stop">1 Stop</option>
              </select>
            </label>
            <label className="col-span-2 text-sm font-medium max-sm:col-span-1">Maximum Price
              <input type="number" min="0" value={maximumPrice} onChange={function (event) { updateMaximumPrice(event.target.value); }} placeholder="Any price" className="mt-1.5 w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-800 focus:ring-1 focus:ring-blue-800" />
            </label>
            <button type="button" onClick={function () { setAirline("All"); setStops("All"); setMaximumPrice(""); setCurrentPage(1); }} className="col-span-2 rounded-md border border-blue-800 py-2.5 text-sm font-semibold text-blue-800 transition hover:bg-blue-800 hover:text-white">Clear filters</button>
          </div>
        )}
      </div>

      {visibleFlights.length > 0 ? visibleFlights.map(function (flight) {
        return <FlightCard key={flight.id} {...flight} from={routeFrom} to={routeTo} onViewDetails={onViewDetails} />;
      }) : <p className="border-t p-8 text-center text-sm text-gray-500">No flights match these filters.</p>}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </section>
  );
}