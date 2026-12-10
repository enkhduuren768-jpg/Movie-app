import Link from "next/link";
import { ArrowLeft, Clock, Star } from "lucide-react";
import type { MovieDetail } from "@/lib/tmdb";
import { TrailerButton } from "../home/TrailerButton";

export function MovieHero({ movie, hall }: { movie: MovieDetail; hall: string }) {
  const cast =
    movie.credits?.cast
      ?.slice(0, 5)
      .map((c) => c.name)
      .join(" · ") || "Cast information unavailable";

  const trailer = movie.videos?.results.find((video) => video.site === "YouTube" && video.type === "Trailer" && video.official);

  return (
    <section className="relative overflow-hidden bg-black text-white">
      {movie.backdrop_path && <img src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt="" className="absolute inset-0 size-full object-cover opacity-50" />}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-10 pb-16 pt-10">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
          <ArrowLeft size={16} /> Back to movies
        </Link>

        <div className="flex flex-col gap-8 md:flex-row">
          {movie.poster_path && <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="w-60 rounded-2xl object-cover shadow-2xl" />}

          <div className="max-w-3xl">
            <span className="rounded-full border border-white/40 px-3 py-1 text-xs font-semibold tracking-widest">HALL {hall}</span>
            <h1 className="mt-4 text-6xl font-extrabold tracking-tight">{movie.title}</h1>

            <div className="mt-6 flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5">
                <Star size={16} className="fill-current" />
                {movie.vote_average.toFixed(1)}
              </span>
              <span className="text-white/40">|</span>
              <span className="flex items-center gap-1.5">
                <Clock size={16} /> {movie.runtime} min
              </span>
              <span className="text-white/40">|</span>
              <span>{movie.genres[0]?.name}</span>
            </div>

            <p className="mt-6 text-lg leading-relaxed text-white/90">{movie.overview}</p>
            <p className="mt-6 text-sm">
              <span className="font-semibold">Starring</span> <span className="text-white/70">{cast}</span>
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
