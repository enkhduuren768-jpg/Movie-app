import { Suspense } from "react";
import { Booking } from "@/components/movie/Booking";
import { MovieHero } from "@/components/movie/MovieHero";
import { getMovie } from "@/lib/tmdb";
import { Navbar } from "@/components/layout/Navbar";
import { MovieFooter } from "@/components/home/MovieFooter";

async function MovieDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = await getMovie(id);

  return (
    <>
      <Navbar />
      <MovieHero movie={movie} hall={movie.hall} />
      <Booking
        movieTitle={movie.title}
        posterUrl={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        movieId={movie.id}
        hall={movie.hall}
        price={20000}
        showtimes={movie.time ? [movie.time] : []}
      />
    </>
  );
}

export default function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main>
      <Suspense fallback={<p className="p-10"></p>}>
        <MovieDetails params={params} />
      </Suspense>
      <MovieFooter />
    </main>
  );
}
