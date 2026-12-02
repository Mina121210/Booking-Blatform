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
    <article className="flex gap-3 border-t border-gray-300 p-3 sm:gap-5">
      <img src={image} alt={name} loading="lazy" className="h-[105px] w-[115px] shrink-0 rounded-md object-cover sm:h-[115px] sm:w-[170px]" />

      <div className="min-w-0 flex-1">
        <h2 className="text-xs font-bold sm:text-sm">{name}</h2>
        <p className="mt-1 text-[11px] text-gray-500">📍 {country}</p>
        <p className="mt-2 text-yellow-400">★★★★★</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="rounded bg-blue-800 px-2 text-[10px] text-white">{rate}</span>
          <p className="text-[11px]">{text}</p>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <h2 className="text-lg font-bold sm:text-2xl">${price}</h2>
        <p className="text-xs sm:text-sm">per night</p>
        <button type="button" onClick={handleViewDetails} className="mt-3 rounded-sm border border-blue-800 bg-blue-800 p-1 text-[10px] font-semibold text-white transition duration-300 hover:bg-white hover:text-blue-800 active:scale-95 sm:text-[10px">
          View Details
        </button>
      </div>
    </article>
  );
}