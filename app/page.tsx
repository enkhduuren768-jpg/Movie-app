import { FeaturedMovie } from "@/components/home/FeaturedMovie";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { getMovies } from "@/lib/tmdb";
import { Clapperboard, ScanLine } from "lucide-react";
import { Lineup } from "@/components/home/LineUp";
import { MovieFooter } from "@/components/home/MovieFooter";
import { Navbar } from "@/components/layout/Navbar";
const HomePage = async () => {
  const movies = await getMovies();

  return (
    <div>
      <header className=" z-40 border-b border-border bg-background/80 backdrop-blur sticky top-0">
        <Navbar />
      </header>
      <FeaturedMovie movie={movies[0]} />
      <Lineup movies={movies} />
      <MovieFooter />
    </div>
  );
};

export default HomePage;
