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
    <article className="flex items-center justify-between gap-3 border-t border-gray-300 p-4 transition hover:bg-gray-50 max-sm:gap-1 max-sm:p-2 max-[380px]:gap-0 max-[380px]:p-1">
      <div className="flex w-[90px] shrink-0 flex-col items-center justify-center text-center max-sm:w-[42px] max-[380px]:w-[32px]">
        <span className="text-2xl max-sm:text-lg max-[380px]:text-sm">{airlineIcon}</span>
        <p className="mt-2 text-xs text-gray-500 max-sm:mt-1 max-sm:text-[9px] max-[380px]:mt-0.5 max-[380px]:text-[7px]">{airline}</p>
      </div>

      <div className="flex min-w-0 items-center gap-3 sm:gap-6 max-sm:flex-1 max-sm:justify-center max-sm:gap-1 max-[380px]:gap-0">
        <div className="min-w-0">
          <h3 className="text-base font-bold sm:text-lg max-sm:text-xs max-[380px]:text-[10px]">{fromTime}</h3>
          <p className="text-sm text-gray-500 max-sm:text-[9px] max-[380px]:text-[8px]">{from}</p>
        </div>

        <div className="shrink-0 text-center max-sm:scale-90 max-[380px]:scale-75">
          <p className="text-xs text-gray-500 sm:text-sm max-sm:text-[9px] max-[380px]:text-[7px]">{duration}</p>
          <div className="my-2 flex items-center justify-center gap-2 max-sm:my-1 max-sm:gap-0.5 max-[380px]:my-0.5 max-[380px]:gap-0">
            <span className="h-[2px] w-5 bg-gray-300 sm:w-[45px] max-sm:w-2 max-[380px]:w-1.5" />
            <span className="text-lg text-blue-800 max-sm:text-sm max-[380px]:text-xs">{icon}</span>
            <span className="h-[2px] w-5 bg-gray-300 sm:w-[45px] max-sm:w-2 max-[380px]:w-1.5" />
          </div>
          <p className={stop === "Non-stop" ? "text-xs text-green-600 sm:text-sm max-sm:text-[9px] max-[380px]:text-[7px]" : "text-xs text-orange-500 sm:text-sm max-sm:text-[9px] max-[380px]:text-[7px]"}>{stop}</p>
        </div>

        <div className="min-w-0">
          <h3 className="text-base font-bold sm:text-lg max-sm:text-xs max-[380px]:text-[10px]">{toTime}</h3>
          <p className="text-sm text-gray-500 max-sm:text-[9px] max-[380px]:text-[8px]">{to}</p>
        </div>
      </div>

      <div className="shrink-0 text-right max-sm:w-[62px] max-[380px]:w-[48px]">
        <h2 className="text-lg font-bold sm:text-[22px] max-sm:text-sm max-[380px]:text-xs">${price}</h2>
        <p className="text-xs text-gray-800 sm:text-sm max-sm:text-[9px] max-[380px]:text-[7px]">per person</p>
        <button type="button" onClick={handleViewDetails} className="mt-3 rounded-sm border border-blue-800 bg-blue-800 p-1 text-[10px] font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-800 active:scale-95 sm:text-[10px] max-sm:mt-1 max-sm:px-1 max-sm:py-1 max-sm:text-[8px] max-[380px]:mt-0.5 max-[380px]:px-0.5 max-[380px]:py-0.5 max-[380px]:text-[7px]">
          View Details
        </button>
      </div>
    </article>
  );
}
