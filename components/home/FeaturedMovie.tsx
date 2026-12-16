import { Star, Armchair, CalendarDays, ArrowRight } from "lucide-react";
import type { Movie } from "@/lib/tmdb";
import { GENRES } from "@/constants/genres";
import Link from "next/link";
import { Button } from "@base-ui/react";

export const FeaturedMovie = ({ movie }: { movie: Movie }) => {
  return (
    <div className="relative mx-auto sm:mt-6 sm:w-11/12 max-w-7xl overflow-hidden sm:rounded-3xl">
      <img className="absolute inset-0 h-full w-full object-cover" src={`https://image.tmdb.org/t/p/original/${movie.backdrop_path}`} alt={movie.title} />

      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      <div className="relative flex min-h-120 flex-col justify-center px-5 py-8 sm:min-h-136 sm:px-10 sm:py-12 lg:min-h-152 lg:px-16">
        <p className="flex items-center gap-2 text-[#F5F5F4] font-semibold text-xs tracking-widest mb-4 sm:mb-6">
          <span className="h-0.5 w-6 bg-red-700"></span>
          FEATURED SCREENING
        </p>

        <p className="max-w-xl text-3xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl text-white">{movie.title}</p>

        <div className="flex flex-wrap items-center gap-3 pt-5">
          <div className="flex items-center gap-2">
            <Star className="text-white fill-current size-4" />
            <p className="text-white text-sm font-semibold">{movie.vote_average.toFixed(1)}</p>
          </div>

          <span className="text-white/40">|</span>

          <p className="text-[#D4D4D8] text-xs sm:text-sm">{movie.genre_ids.map((id: number) => GENRES[id]).join(" · ")}</p>
        </div>

        <p className="max-w-xl text-[#D4D4D8] text-sm leading-6 sm:leading-7 pb-7 pt-5">{movie.overview}</p>

        <div className="flex flex-wrap gap-3">
          <Link href={`/movies/${movie.id}`}>
            <Button className="h-11 bg-[#82181A] rounded-[10px] flex hover:bg-red-950 text-white items-center justify-center px-5">
              <Armchair size={15} className="mr-2" />
              <span className="text-sm font-medium">Get tickets</span>
              <ArrowRight size={17} className="ml-2" />
            </Button>
          </Link>

          <Button
            nativeButton={false}
            render={<a href="#now-showing" />}
            className="flex border border-white/20 h-11 bg-[#1d1d1c] text-white rounded-[10px] hover:bg-gray-800 items-center justify-center px-5"
          >
            <CalendarDays size={15} className="mr-2" />
            <span className="text-sm font-medium">Browse lineup</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
