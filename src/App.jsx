import { useRef, useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Home/Hero";
import SearchBar from "./Components/Home/SearchBar";
import PopularDestinationSection from "./Components/Home/PopularDestinationSection";
import WhyChooseUs from "./Components/Home/WhyChooseUs";
import SearchResults from "./Components/SearchResults/SearchResults";
import FlightsSection from "./Components/SearchResults/FlightsSection";
import HotelsSection from "./Components/SearchResults/HotelsSection";
import FlightDetailsCard from "./Components/FlightsDetails/FlightDetailsCard";
import BookingFlight from "./Components/FlightsDetails/BookingFlight";
import BreadcrumbFlight from "./Components/FlightsDetails/BreadcrumbFlight";
import BreadcrumbHotel from "./Components/HotelsDetails/BreadcrumbHotel";
import HotelDetailsCard from "./Components/HotelsDetails/HotelDetailsCard";
import BookingHotel from "./Components/HotelsDetails/BookingHotel";
import Footer from "./Components/Footer/Footer";
import Container from "./Components/Container/Container";
import PageLoader from "./Components/PageLoader";
import { navigateWithLoader } from "./utils/PageLoader";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [searchData, setSearchData] = useState(null);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const isTransitioning = useRef(false);

  function navigateToPage(page, updatePageData) {
    if (isTransitioning.current) {
      return;
    }

    isTransitioning.current = true;

    navigateWithLoader(function () {
      if (typeof updatePageData === "function") {
        updatePageData();
      }

      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "instant" });
      isTransitioning.current = false;
    });
  }

  function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handlePopularDestination(destination) {
    navigateToPage("results", function () {
      setSearchData({
        from: "Cairo (CAI)",
        to: `${destination.title} (${destination.airportCode})`,
        checkIn: "2026-12-10",
        checkOut: "2026-12-15",
        travelers: 2,
      });
    });
  }

  function handleSearch(data) {
    navigateToPage("results", function () {
      setSearchData(data);
    });
  }

  function handleViewFlight(flight) {
    navigateToPage("flight-details", function () {
      setSelectedFlight(flight);
    });
  }

  function handleViewHotel(hotel) {
    navigateToPage("hotel-details", function () {
      setSelectedHotel(hotel);
    });
  }

  function handleBackToResults() {
    navigateToPage("results");
  }

  function handleGoHome() {
    navigateToPage("home");
  }

  function renderHomePage() {
    return (
      <>
        <Hero
          onStartJourney={function () { scrollToSection("search-section"); }}
          onViewDestinations={function () { scrollToSection("popular-destinations"); }}
        />
        <Container>
          <div id="search-section" className="pt-8 scroll-mt-24">
            <SearchBar onSearch={handleSearch} />
          </div>
          <PopularDestinationSection onSelectDestination={handlePopularDestination} />
          <WhyChooseUs />
        </Container>
      </>
    );
  }

  function renderResultsPage() {
    return (
      <Container>
        <div className="pt-24">
          <SearchResults searchData={searchData} onEditSearch={handleGoHome} onBack={handleGoHome} />
          <div className="grid gap-5 lg:grid-cols-2">
            <FlightsSection searchData={searchData} onViewDetails={handleViewFlight} />
            <HotelsSection onViewDetails={handleViewHotel} />
          </div>
        </div>
      </Container>
    );
  }

  function renderFlightDetailsPage() {
    return (
      <Container>
        <div className="pt-20">
          <BreadcrumbFlight onBack={handleBackToResults} />
          <div className="grid gap-8 lg:grid-cols-2">
            <FlightDetailsCard flight={selectedFlight} />
            <BookingFlight flight={selectedFlight} />
          </div>
        </div>
      </Container>
    );
  }

  function renderHotelDetailsPage() {
    return (
      <Container>
        <div className="pt-20">
          <BreadcrumbHotel onBack={handleBackToResults} hotel={selectedHotel} />
          <div className="my-5 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <HotelDetailsCard hotel={selectedHotel} />
            <BookingHotel hotel={selectedHotel} />
          </div>
        </div>
      </Container>
    );
  }

  return (
    <>
      <Navbar onLogoClick={handleGoHome} />
      {currentPage === "home" && renderHomePage()}
      {currentPage === "results" && renderResultsPage()}
      {currentPage === "flight-details" && renderFlightDetailsPage()}
      {currentPage === "hotel-details" && renderHotelDetailsPage()}
      <Footer />
      <PageLoader />
    </>
  );
}