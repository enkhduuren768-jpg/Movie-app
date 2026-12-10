import { Star, Clock, ArrowUpRight } from "lucide-react";
import type { Movie } from "@/lib/tmdb";
import { GENRES } from "@/constants/genres";
import Link from "next/link";

type MovieCardsProps = {
  movie: Movie;
};

export const MovieCards = ({ movie }: MovieCardsProps) => {
  return (
    <Link href={`/movies/${movie.id}`} className=" group block">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-[14px]  border bg-card  transition duration-300  hover:border-white/30 hover:shadow-xl">
        <div className="group relative overflow-hidden">
          <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="aspect-2/3 w-full object-cover group-hover:scale-105 transition duration-300   " />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20" />

          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white">Hall {movie.hall}</span>
          <p className="absolute bottom-3  left-3 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
            <Star size={12} className="fill-current" />

            {movie.vote_average.toFixed(1)}
          </p>
          <button
            type="button"
            aria-label={movie.title}
            className="absolute bottom-3 right-3 flex size-10 translate-y-2 cursor-pointer items-center justify-center rounded-full bg-white text-[#0A0A0A] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="px-3.5 pt-3.5">
          <h2 className="text-base font-semibold leading-snug">{movie.title}</h2>
          <p className="pt-1.5 text-xs text-[#A1A1A1]">
            {movie.genre_ids
              .slice(0, 3)
              .map((id: number) => GENRES[id])
              .join(" · ")}
          </p>
        </div>

        <div className="mt-auto px-3.5 pt-6">
          <p className="flex items-center gap-1.5 border-t border-dashed py-4 text-xs text-[#A1A1A1]">
            <Clock size={14} />
            Daily · {movie.time}
          </p>
        </div>
      </div>
    </Link>
  );
};
