import { useState } from "react";
import FlightForm from "./FlightForm";

export default function BookingFlight({ flight }) {
  const [open, setOpen] = useState(false);

  const price = flight?.price ? flight.price * 2 : 640;

  return (
    <>
      <div className="rounded-md mt-4 mb-3 p-6 shadow-sm shadow-gray-400 bg-white">
        <h2 className="text-2xl font-bold mb-8">📋 Booking</h2>

        <div className="space-y-2 text-[12px]">
          <Row icon="✈" title="Flight Price" value={`$${price}`} />
          <Row icon="🧾" title="Taxes" value="$40" />
          <Row icon="💺" title="Seats" value="Window" />
          <Row icon="🛡" title="Insurance" value="Included" />
          <Row icon="💳" title="Payment" value="Visa" />
          <Row icon="🧳" title="Baggage" value="30kg" />
        </div>

        <hr className="my-5" />

        <div className="flex justify-between">
          <span className="font-bold">Total</span>
          <span className="text-2xl font-black text-blue-800">
            ${price + 40}
          </span>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="w-full mt-5 h-[50px] rounded-2xl bg-blue-800 text-white font-bold hover:bg-blue-900 duration-300"
        >
          Book Now
        </button>
      </div>

      <FlightForm open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function Row({ icon, title, value }) {
  return (
    <div className="bg-gray-200 rounded-2xl p-4 flex justify-between">
      <div className="flex gap-3">
        <span>{icon}</span>
        <span>{title}</span>
      </div>
      <span className="font-bold">{value}</span>
    </div>
  );
}