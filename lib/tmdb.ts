import { cache } from "react";
import { hallIds, SHOWTIMES } from "@/constants/halls";

export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  hall: string;
  genre_ids: number[];
  time: string;
};

export type MovieDetail = Omit<Movie, "hall" | "time" | "genre_ids"> & {
  hall: string;
  time?: string;
  runtime: number;
  genres: { id: number; name: string }[];
  credits: { cast: { name: string }[] };
  videos: {
    results: {
      key: string;
      site: string;
      type: string;
      official: boolean;
    }[];
  };
};

export const requestMovieData = async <T>(path: string, query = ""): Promise<T> => {
  const apiKey = process.env.TMDB_API_KEY;

  const response = await fetch(
    `https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}${query ? `&${query}` : ""}`,
    { next: { revalidate: 3600 } },
  );

  if (!response.ok) throw new Error(`TMDB алдаа: ${response.status}`);

  return response.json();
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

  return movies.results.map((movie, index) => ({ ...movie, ...getSlot(index) }));
});

export const getMovie = cache(async (id: string): Promise<MovieDetail> => {
  const [detail, movies] = await Promise.all([
    requestMovieData<Omit<MovieDetail, "hall" | "time">>(
      id,
      "append_to_response=credits,videos"
    ),
    getMovies(),
  ]);


  const slot = movies.find((m) => m.id === detail.id);

  return {
    ...detail,
    hall: slot?.hall ?? hallIds[0],
    time: slot?.time,
  };
});