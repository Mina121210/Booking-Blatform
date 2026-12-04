import { useState } from "react";

const airportSuggestions = [
  { city: "Cairo", country: "Egypt", code: "CAI" },
  { city: "Dubai", country: "United Arab Emirates", code: "DXB" },
  { city: "Abu Dhabi", country: "United Arab Emirates", code: "AUH" },
  { city: "Istanbul", country: "Turkey", code: "IST" },
  { city: "Jeddah", country: "Saudi Arabia", code: "JED" },
  { city: "Riyadh", country: "Saudi Arabia", code: "RUH" },
  { city: "Doha", country: "Qatar", code: "DOH" },
  { city: "London", country: "United Kingdom", code: "LHR" },
  { city: "Paris", country: "France", code: "CDG" },
  { city: "Frankfurt", country: "Germany", code: "FRA" },
  { city: "Athens", country: "Greece", code: "ATH" },
  { city: "Amman", country: "Jordan", code: "AMM" },
  { city: "Muscat", country: "Oman", code: "MCT" },
  { city: "Kuwait City", country: "Kuwait", code: "KWI" },
  { city: "Bali", country: "Indonesia", code: "DPS" },
];

function SearchBar({ onSearch }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [travelers, setTravelers] = useState("1");
  const [activeField, setActiveField] = useState("");

  function getSuggestions(value) {
    const searchValue = value.trim().toLowerCase();

    if (!searchValue) {
      return airportSuggestions.slice(0, 7);
    }

    return airportSuggestions.filter(function (airport) {
      return (
        airport.city.toLowerCase().includes(searchValue) ||
        airport.country.toLowerCase().includes(searchValue) ||
        airport.code.toLowerCase().includes(searchValue)
      );
    });
  }

  function selectAirport(airport, field) {
    const airportValue = `${airport.city} (${airport.code})`;

    if (field === "from") {
      setFrom(airportValue);
    } else {
      setTo(airportValue);
    }

    setActiveField("");
  }

  function swapLocations() {
    setFrom(to);
    setTo(from);
  }

  function handleSubmit(event) {
    event.preventDefault();

    onSearch({
      from: from.trim(),
      to: to.trim(),
      checkIn: checkIn,
      checkOut: checkOut,
      travelers: Number(travelers),
    });
  }

  function renderAirportField(label, field, value, setValue, placeholder) {
    const suggestions = getSuggestions(value);
    const isActive = activeField === field;

    return (
      <div className="relative">
        <label className="mb-2 block text-sm font-bold text-blue-800" htmlFor={field}>
          {label}
        </label>
        <input
          id={field}
          type="text"
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onFocus={function () {
            setActiveField(field);
          }}
          onChange={function (event) {
            setValue(event.target.value);
            setActiveField(field);
          }}
          onKeyDown={function (event) {
            if (event.key === "Escape") {
              setActiveField("");
            }
          }}
          onBlur={function () {
            setActiveField("");
          }}
          className="h-12 w-full rounded-md border px-4 placeholder:text-gray-500 focus:border-[#003BFF] focus:outline-none"
        />

        {isActive && (
          <div className="absolute left-0 right-0 top-full z-40 mt-2 max-h-64 overflow-y-auto rounded-lg border border-gray-200 bg-white p-2 shadow-xl">
            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
              {value.trim() ? "Matching destinations" : "Popular destinations"}
            </p>
            {suggestions.length > 0 ? (
              suggestions.map(function (airport) {
                return (
                  <button
                    key={airport.code}
                    type="button"
                    onMouseDown={function (event) {
                      event.preventDefault();
                      selectAirport(airport, field);
                    }}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left hover:bg-blue-50"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-gray-800">{airport.city}</span>
                      <span className="text-xs text-gray-500">{airport.country}</span>
                    </span>
                    <span className="text-sm font-semibold text-blue-800">{airport.code}</span>
                  </button>
                );
              })
            ) : (
              <p className="px-3 py-3 text-sm text-gray-500">No destinations found.</p>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <section className="w-full px-0 lg:px-13">
      <form onSubmit={handleSubmit} className="w-full rounded-md border bg-white p-4">
        <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-2 lg:grid-cols-6">
          <div className="relative md:col-span-2">
            <div className="grid grid-cols-2 gap-5">
              {renderAirportField("From", "from", from, setFrom, "Where from?")}
              {renderAirportField("To", "to", to, setTo, "Where to?")}
            </div>
            <button
              type="button"
              onClick={swapLocations}
              aria-label="Swap departure and destination"
              className="absolute left-1/2 top-[69%] z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-[#003BFF] shadow-md"
            >
              ⇄
            </button>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-blue-800" htmlFor="check-in">Check In</label>
            <input id="check-in" type="date" value={checkIn} onChange={function (event) { setCheckIn(event.target.value); }} className="h-12 w-full rounded-md border px-2 focus:border-blue-600 focus:outline-none" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-blue-800" htmlFor="check-out">Check Out</label>
            <input id="check-out" type="date" value={checkOut} min={checkIn || undefined} onChange={function (event) { setCheckOut(event.target.value); }} className="h-12 w-full rounded-md border px-2 focus:border-[#003BFF] focus:outline-none" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-blue-800" htmlFor="travelers">Travelers</label>
            <input id="travelers" type="number" min="1" max="9" value={travelers} onChange={function (event) { setTravelers(event.target.value); }} className="h-12 w-full rounded-md border px-4 focus:border-blue-600 focus:outline-none" />
          </div>

          <button type="submit" disabled={!from.trim() || !to.trim() || !checkIn || !checkOut || Number(travelers) < 1 || checkOut <= checkIn} className="h-[50px] rounded-md bg-blue-800 font-semibold text-white transition-transform duration-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50">
            Search
          </button>
        </div>
      </form>
    </section>
  );
}

export default SearchBar;