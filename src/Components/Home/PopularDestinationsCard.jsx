function PopularDestinationsCard({ image, title, country, rating, price, onViewDetails }) {
  return (
    <div className="rounded-md overflow-hidden shadow-sm shadow-gray-400 hover:scale-[1.03] transition-all duration-700">
      <img src={image} alt={title} className="w-full h-[135px] object-cover" />

      <div className="p-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-yellow-400 text-sm">★★★★★</span>
          <span className="text-gray-500 text-sm">{rating}</span>
        </div>

        <h3 className="text-[14px] font-bold text-[#081437]">{title}</h3>

        <p className="mt-1 text-[12px] text-gray-500">📍 {country}</p>

        <div className="flex justify-between items-end mt-0">
          <div>
            <span className="text-[17px] font-bold text-[#081437]">
              ${price}
            </span>
            <span className="text-gray-400 text-sm">/ night</span>
          </div>

          <button type="button" onClick={onViewDetails} className="px-2 py-[4px] active:scale-95 rounded-md border-2 border-blue-800 bg-transparent text-blue-800 text-[13px] font-semibold hover:bg-blue-800 hover:text-white focus:outline-none transition-all duration-300">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default PopularDestinationsCard;