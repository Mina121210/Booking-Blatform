export default function FlightCard({
  id,
  airline,
  airlineIcon,
  icon,
  from,
  to,
  fromTime,
  toTime,
  duration,
  stop,
  price,
  onViewDetails,
}) {
  
  function handleViewDetails() {
    onViewDetails({
      id,
      airline,
      airlineIcon,
      icon,
      from,
      to,
      fromTime,
      toTime,
      duration,
      stop,
      price,
    });
  }

  return (
    <article className="flex items-center justify-between gap-3 border-t border-gray-300 p-4 transition hover:bg-gray-50">
      <div className="flex w-[90px] shrink-0 flex-col items-center justify-center text-center">
        <span className="text-2xl">{airlineIcon}</span>
        <p className="mt-2 text-xs text-gray-500">{airline}</p>
      </div>

      <div className="flex min-w-0 items-center gap-3 sm:gap-6">
        <div>
          <h3 className="text-base font-bold sm:text-lg">{fromTime}</h3>
          <p className="text-sm text-gray-500">{from}</p>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500 sm:text-sm">{duration}</p>
          <div className="my-2 flex items-center justify-center gap-2">
            <span className="h-[2px] w-5 bg-gray-300 sm:w-[45px]" />
            <span className="text-lg text-blue-800">{icon}</span>
            <span className="h-[2px] w-5 bg-gray-300 sm:w-[45px]" />
          </div>
          <p className={stop === "Non-stop" ? "text-xs text-green-600 sm:text-sm" : "text-xs text-orange-500 sm:text-sm"}>{stop}</p>
        </div>

        <div>
          <h3 className="text-base font-bold sm:text-lg">{toTime}</h3>
          <p className="text-sm text-gray-500">{to}</p>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <h2 className="text-lg font-bold sm:text-[22px]">${price}</h2>
        <p className="text-xs text-gray-800 sm:text-sm">per person</p>
        <button type="button" onClick={handleViewDetails} className="mt-3 rounded-sm border border-blue-800 bg-blue-800 p-1 text-[10px] font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-800 active:scale-95 sm:text-[10px]">
          View Details
        </button>
      </div>
    </article>
  );
}