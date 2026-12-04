export default function HotelCard({
  id,
  image,
  name,
  country,
  price,
  rate,
  text,
  onViewDetails,
}) {
  function handleViewDetails() {
    onViewDetails({ id, image, name, country, price, rate, text });
  }

  return (
    <article className="flex gap-3 border-t border-gray-300 p-3 sm:gap-5 max-sm:gap-2 max-sm:p-2 max-[380px]:gap-1 max-[380px]:p-1">
      <img src={image} alt={name} loading="lazy" className="h-[105px] w-[115px] shrink-0 rounded-md object-cover sm:h-[115px] sm:w-[170px] max-sm:h-[76px] max-sm:w-[66px] max-[380px]:h-[58px] max-[380px]:w-[52px]" />

      <div className="min-w-0 flex-1">
        <h2 className="text-xs font-bold sm:text-sm max-sm:text-[10px] max-[380px]:text-[8px]">{name}</h2>
        <p className="mt-1 text-[11px] text-gray-500 max-sm:text-[9px] max-[380px]:mt-0.5 max-[380px]:text-[7px]">📍 {country}</p>
        <p className="mt-2 text-yellow-400 max-sm:mt-1 max-sm:text-xs max-[380px]:mt-0.5 max-[380px]:text-[9px]">★★★★★</p>
        <div className="mt-2 flex items-center gap-2 max-sm:mt-1 max-sm:gap-1 max-[380px]:mt-0.5 max-[380px]:gap-0.5">
          <span className="rounded bg-blue-800 px-2 text-[10px] text-white max-sm:px-1 max-sm:text-[8px] max-[380px]:px-0.5 max-[380px]:text-[7px]">{rate}</span>
          <p className="text-[11px] max-sm:text-[9px] max-[380px]:text-[7px]">{text}</p>
        </div>
      </div>

      <div className="shrink-0 text-right max-sm:w-[58px] max-[380px]:w-[48px]">
        <h2 className="text-lg font-bold sm:text-2xl max-sm:text-sm max-[380px]:text-xs">${price}</h2>
        <p className="text-xs sm:text-sm max-sm:text-[9px] max-[380px]:text-[7px]">per night</p>
        <button type="button" onClick={handleViewDetails} className="mt-3 rounded-sm border border-blue-800 bg-blue-800 p-1 text-[10px] font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-800 active:scale-95 sm:text-[10px] max-sm:mt-1 max-sm:px-1 max-sm:py-1 max-sm:text-[8px] max-[380px]:mt-0.5 max-[380px]:px-0.5 max-[380px]:py-0.5 max-[380px]:text-[7px]">
          View Details
        </button>
      </div>
    </article>
  );
}
