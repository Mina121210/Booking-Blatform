import hotelImageOne from "../assets/file_0000000097c471f484f1c699af39c44b.png";
import hotelImageTwo from "../assets/file_00000000bb1871f4b8ad15884f343592.png";
import hotelImageThree from "../assets/file_00000000eff871f4af4dd0d890e0708c.png";
import hotelImageFour from "../assets/file_00000000a6ac71f494a5f4666946a269.png";
import hotelImageFive from "../assets/file_00000000592071f4ad9d3f44a2274ffd.png";
import hotelImageSix from "../assets/file_00000000ea7471f4a803fa1595b89f5b.png";
import hotelImageSeven from "../assets/file_00000000ea5871f4bd89748edb3bffe2.png";
import hotelImageEight from "../assets/file_000000001a7471f49577ff4471f06ef1.png";

const hotelImages = [hotelImageOne, hotelImageTwo, hotelImageThree, hotelImageFour, hotelImageFive, hotelImageSix, hotelImageSeven, hotelImageEight];

const hotelDetails = [
  ["Address Downtown Dubai", "Dubai, UAE", 120, "9.2", "Exceptional"],
  ["JW Marriott Marquis Dubai", "Dubai, UAE", 95, "9.0", "Wonderful"],
  ["Roda Al Murooj Hotel", "Dubai, UAE", 70, "8.5", "Very Good"],
  ["Atlantis The Palm", "Palm Jumeirah, Dubai, UAE", 245, "9.4", "Exceptional"],
  ["Burj Al Arab Jumeirah", "Jumeirah, Dubai, UAE", 780, "9.6", "Exceptional"],
  ["The Ritz-Carlton Cairo", "Garden City, Cairo, Egypt", 185, "9.1", "Wonderful"],
  ["Four Seasons Hotel Cairo", "Nile Plaza, Cairo, Egypt", 230, "9.3", "Exceptional"],
  ["Steigenberger Hotel El Tahrir", "Downtown Cairo, Egypt", 105, "8.8", "Excellent"],
  ["Hilton Cairo Heliopolis", "Heliopolis, Cairo, Egypt", 115, "8.6", "Excellent"],
  ["Marriott Mena House", "Giza, Egypt", 210, "9.2", "Wonderful"],
  ["The St. Regis Istanbul", "Istanbul, Turkey", 260, "9.3", "Exceptional"],
  ["Swissotel The Bosphorus", "Istanbul, Turkey", 175, "9.0", "Wonderful"],
  ["Hilton London Paddington", "London, United Kingdom", 190, "8.4", "Very Good"],
  ["The Tower Hotel", "London, United Kingdom", 155, "8.2", "Very Good"],
  ["Pullman Paris Tour Eiffel", "Paris, France", 220, "8.7", "Excellent"],
  ["Hotel de la Bourdonnais", "Paris, France", 165, "8.9", "Excellent"],
  ["Grand Hyatt Bali", "Bali, Indonesia", 145, "9.0", "Wonderful"],
  ["The Seminyak Beach Resort", "Seminyak, Bali, Indonesia", 175, "9.1", "Wonderful"],
  ["Hilton Abu Dhabi Yas Island", "Abu Dhabi, UAE", 160, "8.9", "Excellent"],
  ["Radisson Blu Hotel Amman", "Amman, Jordan", 110, "8.6", "Excellent"],
];

const hotels = hotelDetails.map(function (hotel, index) {
  return {
    id: index + 1,
    image: hotelImages[index % hotelImages.length],
    name: hotel[0],
    country: hotel[1],
    price: hotel[2],
    rate: hotel[3],
    text: hotel[4],
  };
});

export default hotels;