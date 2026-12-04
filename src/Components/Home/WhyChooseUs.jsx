import Animation from "./Animation";

export default function WhyChooseUs() {
  const features = [
    {
      icon: "✈️",
      title: "Best Flights",
      desc: "Find the best flight deals to your favorite destinations.",
    },
    {
      icon: "🏨",
      title: "Luxury Hotels",
      desc: "Choose from thousands of comfortable hotels worldwide.",
    },
    {
      icon: "🌍",
      title: "Top Destinations",
      desc: "Discover amazing places and unforgettable travel experiences.",
    },
    {
      icon: "🎧",
      title: "24/7 Support",
      desc: "Our support team is always ready to help whenever you need.",
    },
  ];

  return (
    <section className="pt-7">
      <div className="max-w-7xl mx-auto">
        <div className="text-left mb-7">
          <h2 className="text-[25px] font-bold text-slate-900">
            Why Choose Us
          </h2>
          <p className="mt-1 text-gray-600">
            We make travel easier with the best destinations, trusted booking,
            and excellent customer support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, index) => (
            <Animation key={index}>
              <div className="bg-white rounded-xl shadow-sm shadow-gray-400 p-4 text-center hover:shadow-[0_0_10px_rgba(0,0,0,.12)] transition-all duration-300">
                <div className="text-3xl mb-5">{item.icon}</div>
                <h3 className="text-[19px] font-semibold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-7 text-[13px]">
                  {item.desc}
                </p>
              </div>
            </Animation>
          ))}
        </div>
      </div>
    </section>
  );
}