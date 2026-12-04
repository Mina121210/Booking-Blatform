import PopularDestinationsCard from "./PopularDestinationsCard";
import Animation from "./Animation";
import parisImage from "../../assets/file_000000001a7471f49577ff4471f06ef1.png";
import baliImage from "../../assets/file_0000000097c471f484f1c699af39c44b.png";
import dubaiImage from "../../assets/file_00000000592071f4ad9d3f44a2274ffd.png";
import istanbulImage from "../../assets/file_00000000a6ac71f494a5f4666946a269.png";

const destinations = [
  { id: 1, title: "Paris", country: "France", airportCode: "CDG", rating: "4.8", price: "620", image: parisImage },
  { id: 2, title: "Bali", country: "Indonesia", airportCode: "DPS", rating: "4.7", price: "720", image: baliImage },
  { id: 3, title: "Dubai", country: "UAE", airportCode: "DXB", rating: "4.6", price: "580", image: dubaiImage },
  { id: 4, title: "Istanbul", country: "Turkey", airportCode: "IST", rating: "4.5", price: "470", image: istanbulImage },
];

export default function PopularDestinationSection({ onSelectDestination }) {
  return (
    <section id="popular-destinations" className="pb-4 pt-16 scroll-mt-24">
      <h2 className="text-[25px] font-bold text-[#081437]">Popular Destinations</h2>
      <p className="mb-8 mt-1 text-gray-500">Discover top places loved by travelers around the world.</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map(function (destination) {
          return (
            <Animation key={destination.id}>
              <PopularDestinationsCard {...destination} onViewDetails={function () { onSelectDestination(destination); }} />
            </Animation>
          );
        })}
      </div>
    </section>
  );
}