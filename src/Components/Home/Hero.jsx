import heroImage from "../../assets/file_00000000ea5871f4bd89748edb3bffe2.png";

export default function Hero({ onStartJourney, onViewDestinations }) {
  return (
    <section
      className="relative mt-15 min-h-[35vh] bg-cover bg-center"
      style={{
        backgroundImage:
          `url(${heroImage})`,
      }}
    >
      <div className="relative z-10 max-w-[2000px] mx-auto p-8 lg:p-16">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-white text-[12px] bg-blue-800 backdrop-blur animate-fade-in">
          ✈ Explore The World
        </div>

        <div className="max-w-[700px] mt-5 space-y-6">
          <h1 className="text-black text-3xl md:text-3xl lg:text-4xl font-bold leading-tight">
            Discover Amazing Places
            <br />
            and Create
            <span className="text-blue-800"> Unforgettable</span>
            <br />
            Memories
          </h1>

          <p className="text-gray-700 text-[15px] md:text-[17px] lg:text-[22px] mt-8 leading-6 md:leading-7 sm:max-w-[320px] lg:max-w-[580px]">
            From breathtaking beaches to ancient cities, find the perfect
            destinations and enjoy exclusive deals on flights and hotels.
          </p>

          <div className="mt-10 flex gap-4 flex-wrap">
            <button type="button" onClick={onStartJourney} className="bg-blue-800 p-3 text-[13px] rounded-xl text-white font-bold duration-300 hover:bg-blue-900 active:scale-95">
              Start Your Journey →
            </button>

            <button type="button" onClick={onViewDestinations} className="bg-white font-bold text-[13px] text-blue-800 hover:bg-blue-800 hover:text-white px-3 rounded-xl duration-300 active:scale-95 transition-transform">
              View Destinations
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}