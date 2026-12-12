import css from "./App.module.css";
import { useEffect, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import toast, { Toaster } from "react-hot-toast";
import type { Movie } from "../../types/movie";
import { fetchMovies } from "../../services/movieService";
import SearchBar from "../SearchBar/SearchBar";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";

export default function App() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Movie | null>(null);
  const { data, isLoading, isError, isSuccess, isPlaceholderData } = useQuery({
    queryKey: ["movies", query, page],
    enabled: !!query,
    retry: false,
    queryFn: ({ signal }) => fetchMovies(query, page, signal),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (isSuccess && !isPlaceholderData && data.results.length === 0) {
      toast("No movies found for your request.", { id: "empty" });
    }
  }, [isSuccess, data, isPlaceholderData]);

  function handleSearch(value: string) {
    setPage(1);
    setQuery(value);
  }
  const totalPages = data?.total_pages ?? 0;
  return (
    <div className={css.app}>
      <Toaster />
      <SearchBar onSubmit={handleSearch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {!isError && totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {!isError && !!data?.results.length && (
        <MovieGrid movies={data.results} onSelect={setSelected} />
      )}
      {selected && (
        <MovieModal movie={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
