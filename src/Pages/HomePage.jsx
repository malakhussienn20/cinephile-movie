import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Hero from "../Components/Hero";
import PopularMovies from "../Components/PopularMovies";
import PopularTVShows from "../Components/PopularTV";

export default function HomePage() {
  return (
    <div className="bg-black min-h-screen px-4 py-8">
      {/* Hero Section */}
      <Hero/>
      {/* Popular Movies */}
      <PopularMovies/>

      {/* Popular TV Shows */}
      <PopularTVShows/>
    </div>
  );
}
