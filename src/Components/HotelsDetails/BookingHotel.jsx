import { useState } from "react";
import HotelForm from "./HotelForm";

export default function BookingHotel({ hotel }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-md mt-4 mb-4  bg-white shadow-sm shadow-gray-400 p-8">
      <h2 className="text-2xl font-bold mb-10">Your Stay</h2>

      {/* Check In & Check Out */}
      <div className="grid grid-cols-3 items-center mb-10">
        <div>
          <p className="text-gray-500 text-sm mb-3">Check-in</p>
          <h3 className="text-1xl font-bold">10 Aug, 2024</h3>
        </div>

        <div className="text-center text-4xl font-light">→</div>

        <div className="text-right">
          <p className="text-gray-500 text-sm mb-3">Check-out</p>
          <h3 className="text-1xl font-bold">15 Aug, 2024</h3>
        </div>
      </div>

      {/* Nights & Travelers */}
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <span className="text-1xl">🌙</span>
          <span className="text-sm font-medium">5 Nights</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-1xl">👤</span>
          <span className="text-sm font-medium">2 Travelers</span>
        </div>
      </div>

      <hr className="my-8" />

      {/* Price */}
      <div className="space-y-6">
        <div className="flex justify-between text-sm">
          <span>Room (5 nights)</span>
          <span>${hotel?.price ? hotel.price * 5 : 550}</span>
        </div>

        <div className="flex justify-between text-sm">
          <span>Taxes & fees</span>
          <span>$95</span>
        </div>
      </div>

      <hr className="my-8" />

      {/* Total */}
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-1xl font-bold">Total Price</h3>
          <p className="text-gray-500 mt-2 text-sm">Includes taxes & fees</p>
        </div>
        <span className="text-2xl font-bold">
          ${hotel?.price ? hotel.price * 5 + 95 : 645}
        </span>
      </div>

      <button
        onClick={() => setOpen(true)}
        className="w-full mt-5 h-[50px] rounded-2xl bg-blue-800 text-white font-bold hover:bg-blue-900 duration-300"
      >
        Book Now
      </button>

      <HotelForm open={open} onClose={() => setOpen(false)} />
    </div>
  );
}