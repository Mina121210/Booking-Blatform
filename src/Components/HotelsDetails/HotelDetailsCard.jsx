import hotelMainImage from "../../assets/file_00000000bb1871f4b8ad15884f343592.png";
import hotelRoomImage from "../../assets/file_00000000eff871f4af4dd0d890e0708c.png";

export default function HotelDetailsCard({ hotel }) {
  return (
    <div className="shadow-sm mt-4 mb-4  bg-white shadow-gray-400 rounded-md p-6">
      <div className="grid grid-cols-2 gap-2 h-[230px] rounded-xl overflow-hidden">
        <img
          src={
            hotel?.image || hotelMainImage
          }
          className="w-full h-full object-cover"
          alt="Hotel"
        />
        <img
          src={hotelRoomImage}
          alt="Room"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="mt-8 pl-3">
        <h2 className="text-1xl font-bold">
          {hotel?.name || "Address Downtown Dubai"}
        </h2>

        <div className="flex flex-wrap items-center gap-4 mt-5">
          <span className="text-yellow-500 text-sm">★★★★★</span>
          <span className="bg-blue-800 text-[13px] text-white px-1 py-1 rounded-lg font-semibold">
            {hotel?.rate || "9.2"}
          </span>
          <span className="text-gray-700 font-medium text-[12px]">
            {hotel?.text || "Exceptional"}
          </span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600 text-[12px]">1,245 reviews</span>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <span className="text-xl">📍</span>
          <span className="text-gray-700 text-[15px]">
            {hotel?.country || "Downtown Dubai, Dubai, UAE"}
          </span>
          <button type="button" onClick={function () { window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(hotel?.country || "Dubai, UAE")}`, "_blank", "noopener,noreferrer"); }} className="text-blue-800 text-[15px] font-semibold hover:underline">
            Show on map
          </button>
        </div>
      </div>

      <div className="border-t my-8"></div>

      <div className="grid text-[12px] grid-cols-2 md:grid-cols-3 gap-3 text-gray-700">
        <div>📶 Free Wi-Fi</div>
        <div>🏊 Pool</div>
        <div>🧖 Spa</div>
        <div>🏋 Fitness Center</div>
        <div>🛎 Room Service</div>
        <div>☕ Breakfast</div>
      </div>
    </div>
  );
}