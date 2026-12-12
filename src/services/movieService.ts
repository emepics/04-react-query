import axios from "axios";
import type { Movie } from "../types/movie";
interface MovieResponse {
  results: Movie[];
  total_pages: number;
}
export async function fetchMovies(
  query: string,
  page: number,
  signal?: AbortSignal,
): Promise<MovieResponse> {
  const { data } = await axios.get<MovieResponse>("/api/movies", {
    params: { query, page },
    signal,
  });
  return data;
}
