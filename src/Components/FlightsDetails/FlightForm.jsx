import { useEffect, useState } from "react";

export default function FlightForm({ open, onClose }) {
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  const closeSuccess = () => {
    setShowSuccess(false);
    onClose();
  };

  return (
    <>
      {/* Booking Modal */}
      <div
        onClick={onClose}
        className={`fixed bg-black/70 inset-0 z-50 flex items-center justify-center backdrop-blur-sm transition-all duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-[95%] max-w-4xl rounded-3xl bg-white p-8 shadow-2xl transition-all duration-300 max-sm:my-2 max-sm:max-h-[calc(100dvh-1rem)] max-sm:overflow-y-auto max-sm:rounded-2xl max-sm:p-3 ${
            open ? "scale-100 translate-y-0" : "scale-95 translate-y-8"
          }`}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-2xl hover:text-gray-600 max-sm:top-2 max-sm:right-2 max-sm:text-lg"
          >
            ✕
          </button>

          <h2 className="mb-2 text-4xl font-bold max-sm:mb-1 max-sm:pr-6 max-sm:text-xl">Book Your Flight</h2>
          <p className="mb-8 text-gray-500 max-sm:mb-3 max-sm:text-[10px]">
            Fill in your details to complete your booking.
          </p>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-2 gap-5 max-sm:gap-x-2 max-sm:gap-y-3"
          >
            <Field
              label="Full Name"
              icon="👤"
              type="text"
              placeholder="Enter your full name"
              required
            />
            <Field
              label="Email Address"
              icon="✉️"
              type="email"
              placeholder="Enter your email"
              required
            />
            <Field
              label="Phone Number"
              icon="📞"
              type="tel"
              placeholder="01xxxxxxxxx"
              pattern="[0-9]{11}"
              required
            />

            <div>
              <label className="flex items-center gap-2 font-semibold max-sm:gap-1 max-sm:text-[10px]">
                👥 Number of Passengers
              </label>
              <select
                required
                className="mt-2 w-full min-w-0 rounded-xl border p-3 outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-200 max-sm:mt-1 max-sm:rounded-lg max-sm:p-1.5 max-sm:text-[10px] max-sm:focus:ring-2"
              >
                <option value="">Select Passengers</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
              </select>
            </div>

            <Field label="Departure Date" icon="📅" type="date" required />
            <Field label="Return Date" icon="📅" type="date" required />

            <button
              type="submit"
              className="col-span-2 rounded-xl duration-300 active:scale-97 bg-blue-800 py-4 font-semibold text-white transition-all hover:bg-blue-900 max-sm:py-2.5 max-sm:text-xs"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 backdrop-blur-lg">
          <div className="w-[90%] max-w-md rounded-3xl bg-white p-10 text-center shadow-2xl max-sm:rounded-2xl max-sm:p-5">
            <div className="mb-5 text-6xl max-sm:mb-2 max-sm:text-4xl">✅</div>
            <h3 className="mb-3 text-3xl font-bold text-green-600 max-sm:mb-2 max-sm:text-xl">
              Booking Successful!
            </h3>
            <p className="mb-8 text-gray-600 leading-7 max-sm:mb-4 max-sm:text-xs max-sm:leading-5">
              Your booking has been received successfully.
              <br />
              We will contact you shortly to confirm your reservation.
            </p>
            <button
              onClick={closeSuccess}
              className="w-full duration-300 active:scale-97 rounded-xl bg-blue-800 py-4 font-semibold text-white transition-all hover:bg-blue-900 max-sm:py-2.5 max-sm:text-xs"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Field({ label, icon, ...props }) {
  return (
    <div>
      <label className="mb-1 flex items-center gap-2 font-semibold max-sm:gap-1 max-sm:text-[10px]">
        {icon} {label}
      </label>
      <input
        {...props}
        className="mt-2 w-full min-w-0 rounded-xl border p-3 outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-200 max-sm:mt-1 max-sm:rounded-lg max-sm:p-1.5 max-sm:text-[10px] max-sm:focus:ring-2"
      />
    </div>
  );
}