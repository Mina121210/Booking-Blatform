export default function HotelCard({
  id, image, name, country, price, rate, text, onViewDetails,
}) {
  function handleViewDetails() {
    onViewDetails({ id, image, name, country, price, rate, text });
  }

  return (
    <article className="flex w-full min-w-0 gap-4 border-t border-gray-300 px-4 py-4 sm:gap-5 max-sm:gap-3 max-sm:px-3 max-sm:py-4">
      <img src={image} alt={name} loading="lazy" className="h-[112px] w-[120px] shrink-0 rounded-md object-cover sm:h-[125px] sm:w-[170px] max-sm:h-[92px] max-sm:w-[88px]" />
      <div className="min-w-0 flex-1">
        <h2 className="text-sm font-bold sm:text-base max-sm:text-xs">{name}</h2>
        <p className="mt-1 text-xs text-gray-500 max-sm:text-[10px]">📍 {country}</p>
        <p className="mt-2 text-yellow-400 max-sm:mt-1.5 max-sm:text-sm">★★★★★</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 max-sm:mt-1.5 max-sm:gap-1.5">
          <span className="rounded bg-blue-800 px-2 py-0.5 text-[11px] text-white max-sm:px-1.5 max-sm:text-[10px]">{rate}</span>
          <p className="text-xs max-sm:text-[10px]">{text}</p>
        </div>
      </div>
      <div className="w-[78px] shrink-0 text-right max-sm:w-[72px]">
        <h2 className="whitespace-nowrap text-xl font-bold sm:text-2xl max-sm:text-base">${price}</h2>
        <p className="whitespace-nowrap text-xs sm:text-sm max-sm:text-[10px]">per night</p>
        <button type="button" onClick={handleViewDetails} className="mt-3 whitespace-nowrap rounded-sm border border-blue-800 bg-blue-800 px-2 py-1.5 text-[10px] font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-800 active:scale-95 sm:text-[10px] max-sm:mt-2 max-sm:px-1.5 max-sm:py-1.5 max-sm:text-[9px]">
          View Details
        </button>
      </div>
    </article>
  );
}
