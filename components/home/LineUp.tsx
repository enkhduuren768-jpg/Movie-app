"use client";

import { useState } from "react";
import { ShowLine } from "./ShowLine";
import { HallFilter } from "./HallFilter";
import { MovieCards } from "./MovieCards";
import type { Movie } from "@/lib/tmdb";
import { HallId } from "@/constants/halls";

type LineupProps = {
  movies: Movie[];
};

export const Lineup = ({ movies }: LineupProps) => {
  const [hall, setHall] = useState<HallId | "All halls">("All halls");
  const [search, setSearch] = useState("");

  const visible = movies.filter(
    (movie) =>
      (hall === "All halls" || movie.hall === hall) &&
      movie.title.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <section id="now-showing" className="mt-12 scroll-mt-20">
      <ShowLine search={search} onSearchChange={setSearch} count={visible.length} />
      <HallFilter value={hall} onChange={setHall} />

      {visible.length === 0 ? (
      <div className="mx-auto w-full max-w-6xl px-6 py-8">
      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed px-6 text-center">
        <h3 className="text-lg font-semibold">No movies found</h3>
        <p className="pt-3 text-sm text-muted-foreground">Try a different title or hall.</p>
        <button
          type="button"
          onClick={() => {
            setSearch("");
            setHall("All halls");
          }}
          className="cursor-pointer pt-3 text-sm font-semibold hover:underline"
        >
          Clear filters
        </button>
      </div>
    </div>
      ) : (
        <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
          {visible.map((movie) => (
            <MovieCards key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
};