export default function FlightCard({
  id, airline, airlineIcon, icon, from, to, fromTime, toTime,
  duration, stop, price, onViewDetails,
}) {
  function handleViewDetails() {
    onViewDetails({ id, airline, airlineIcon, icon, from, to, fromTime, toTime, duration, stop, price });
  }

  return (
    <article className="flex w-full min-w-0 items-center justify-between gap-3 border-t border-gray-300 px-4 py-5 transition hover:bg-gray-50 max-sm:gap-2 max-sm:px-3 max-sm:py-4">
      <div className="flex w-[76px] shrink-0 flex-col items-center justify-center text-center max-sm:w-[54px]">
        <span className="text-2xl max-sm:text-xl">{airlineIcon}</span>
        <p className="mt-2 text-xs text-gray-500 max-sm:mt-1 max-sm:text-[10px]">{airline}</p>
      </div>

      <div className="flex min-w-0 flex-1 items-center justify-center gap-3 sm:gap-6 max-sm:gap-1.5">
        <div className="min-w-0 text-center">
          <h3 className="whitespace-nowrap text-base font-bold sm:text-lg max-sm:text-sm">{fromTime}</h3>
          <p className="truncate text-sm text-gray-500 max-sm:text-[10px]">{from}</p>
        </div>
        <div className="shrink-0 text-center">
          <p className="whitespace-nowrap text-xs text-gray-500 sm:text-sm max-sm:text-[10px]">{duration}</p>
          <div className="my-2 flex items-center justify-center gap-1.5 max-sm:my-1.5 max-sm:gap-1">
            <span className="h-[2px] w-5 bg-gray-300 sm:w-[45px] max-sm:w-2.5" />
            <span className="text-lg text-blue-800 max-sm:text-base">{icon}</span>
            <span className="h-[2px] w-5 bg-gray-300 sm:w-[45px] max-sm:w-2.5" />
          </div>
          <p className={stop === "Non-stop" ? "whitespace-nowrap text-xs text-green-600 sm:text-sm max-sm:text-[10px]" : "whitespace-nowrap text-xs text-orange-500 sm:text-sm max-sm:text-[10px]"}>{stop}</p>
        </div>
        <div className="min-w-0 text-center">
          <h3 className="whitespace-nowrap text-base font-bold sm:text-lg max-sm:text-sm">{toTime}</h3>
          <p className="truncate text-sm text-gray-500 max-sm:text-[10px]">{to}</p>
        </div>
      </div>

      <div className="w-[76px] shrink-0 text-right max-sm:w-[68px]">
        <h2 className="whitespace-nowrap text-lg font-bold sm:text-[22px] max-sm:text-base">${price}</h2>
        <p className="whitespace-nowrap text-xs text-gray-800 sm:text-sm max-sm:text-[10px]">per person</p>
        <button type="button" onClick={handleViewDetails} className="mt-3 whitespace-nowrap rounded-sm border border-blue-800 bg-blue-800 px-2 py-1.5 text-[10px] font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-800 active:scale-95 sm:text-[10px] max-sm:mt-2 max-sm:px-1.5 max-sm:py-1.5 max-sm:text-[9px]">
          View Details
        </button>
      </div>
    </article>
  );
}
