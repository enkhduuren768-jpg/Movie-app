
import Link from "next/link";
import { ArrowLeft, Clock, Star } from "lucide-react";
import type { MovieDetail } from "@/lib/tmdb";
import { TrailerButton } from "../home/TrailerButton";

export function MovieHero({
  movie,
  hall,
}: {
  movie: MovieDetail;
  hall: string;
}) {
  const cast =
    movie.credits?.cast
      ?.slice(0, 5)
      .map((c) => c.name)
      .join(" · ") || "Cast information unavailable";

  const trailer = movie.videos?.results.find(
    (video) =>
      video.site === "YouTube" &&
      video.type === "Trailer" &&
      video.official
  );

  return (
    <section className="relative w-full overflow-hidden bg-black text-white">
      {movie.backdrop_path && (
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white sm:mb-8"
        >
          <ArrowLeft size={16} />
          Back to movies
        </Link>

        <div className="flex min-w-0 flex-col gap-6 sm:gap-8 md:flex-row md:items-start">
          {movie.poster_path && (
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-36 max-w-full rounded-xl object-cover shadow-2xl sm:w-48 md:w-60 md:shrink-0"
            />
          )}

          <div className="min-w-0 w-full md:max-w-3xl">
            <span className="inline-block rounded-full border border-white/40 px-3 py-1 text-xs font-semibold tracking-widest">
              HALL {hall}
            </span>

            <h1 className="mt-4 break-words text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              {movie.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm">
              <span className="flex items-center gap-1.5">
                <Star size={16} className="fill-current" />
                {movie.vote_average.toFixed(1)}
              </span>

              <span className="text-white/40">|</span>

              <span className="flex items-center gap-1.5">
                <Clock size={16} />
                {movie.runtime} min
              </span>

              <span className="text-white/40">|</span>

              <span>{movie.genres[0]?.name}</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/90 sm:mt-6 sm:text-base lg:text-lg">
              {movie.overview}
            </p>

            <p className="mt-5 text-sm leading-relaxed">
              <span className="font-semibold">Starring </span>
              <span className="text-white/70">{cast}</span>
            </p>

            <div className="mt-5">
              <TrailerButton videoKey={trailer?.key} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
