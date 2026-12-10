type Hall = {
  rows: number;
  columns: number;
  aislesAfter: number[];
  removed: string[];
  vipRows: string[];
};

type Movie = {
  id: number;
  title: string;
  genres: string[];
  genre_ids: number[];
  poster_path: string | null;
  vote_average: number;
  hall: string;
  release_date: number;
  backdrop_path:string;
  overview: string;
  count: number;
}

