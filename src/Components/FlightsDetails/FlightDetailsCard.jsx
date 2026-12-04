export default function FlightDetailsCard({ flight }) {
  return (
    <div className="rounded-md mt-4 mb-3 p-6 shadow-lg shadow-sm shadow-gray-400 bg-white">
      <h2 className="text-2xl font-bold mb-8">✈ Flight Details</h2>

      {/* Departure */}
      <div className="flex items-center gap-8">
        <div>
          <p className="text-gray-500 text-sm">Departure</p>
          <h1 className="text-sm font-bold mt-1">
            {flight?.fromTime || "08:30"}
          </h1>
          <p className="text-sm">
            {flight?.from || "CAI"} • 10 Aug
          </p>
        </div>

        <div className="flex-1">
          <p className="text-center text-sm font-semibold">
            {flight?.duration || "2h 50m"}
          </p>
          <div className="relative my-4">
            <div className="h-[2px] bg-gray-300" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-3">✈</span>
          </div>
          <p className="text-center text-sm text-green-600">
            {flight?.stop || "Non-stop"}
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Arrival</p>
          <h1 className="text-sm font-bold mt-1">
            {flight?.toTime || "13:20"}
          </h1>
          <p className="text-sm">
            {flight?.to || "DXB"} • 10 Aug
          </p>
        </div>
      </div>

      <hr className="my-7" />

      {/* Return */}
      <div className="flex items-center gap-8">
        <div>
          <p className="text-gray-500 text-sm">Return</p>
          <h1 className="text-sm font-bold mt-1">15:00</h1>
          <p className="text-sm">DXB • 15 Aug</p>
        </div>

        <div className="flex-1">
          <p className="text-center font-semibold">2h 45m</p>
          <div className="relative my-4">
            <div className="h-[2px] bg-gray-300" />
            <span className="absolute left-1/2 -translate-x-1/2 -top-3">✈</span>
          </div>
          <p className="text-center text-sm text-green-600">Non-stop</p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">Arrival</p>
          <h1 className="text-sm font-bold mt-1">17:45</h1>
          <p className="text-sm">CAI • 15 Aug</p>
        </div>
      </div>

      <hr className="my-7" />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-4">
        <div className="shadow-sm shadow-gray-400 rounded-md p-2">
          <div className="text-[15px]">👥</div>
          <div>
            <p className="text-gray-400 mt-2 text-[11px]">Passengers</p>
            <h3 className="font-bold text-[13px]">2 Adults</h3>
          </div>
        </div>

        <div className="shadow-sm shadow-gray-400 rounded-lg p-2">
          <div className="text-[15px]">💺</div>
          <p className="text-gray-500 mt-2 text-[11px]">Class</p>
          <h3 className="font-bold text-[13px]">Economy</h3>
        </div>

        <div className="shadow-sm shadow-gray-400 rounded-lg p-2">
          <div className="text-[15px]">🧳</div>
          <p className="text-gray-500 mt-2 text-[11px]">Baggage</p>
          <h3 className="font-bold text-[13px]">30kg / Person</h3>
        </div>

        <div className="shadow-sm shadow-gray-400 rounded-lg p-2">
          <div className="text-[15px]">🍽</div>
          <p className="text-gray-500 mt-2 text-[11px]">Meal</p>
          <h3 className="font-bold text-[13px]">Included</h3>
        </div>

        <div className="shadow-sm shadow-gray-400 rounded-lg p-5">
          <div className="text-[15px]">🔄</div>
          <p className="text-gray-500 mt-2 text-[11px]">Refund</p>
          <h3 className="font-bold text-[13px]">Refundable</h3>
        </div>

        <div className="shadow-sm shadow-gray-400 rounded-lg p-5">
          <div className="text-[15px]">🛫</div>
          <p className="text-gray-500 mt-2 text-[11px]">Aircraft</p>
          <h3 className="font-bold text-[13px]">Boeing 777</h3>
        </div>
      </div>
    </div>
  );
}