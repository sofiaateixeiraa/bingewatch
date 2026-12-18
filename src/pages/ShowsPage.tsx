import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import GenreFilter from "../components/GenreFilter";
import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar";
import ShowGrid from "../components/ShowGrid";
import type { WatchlistProps } from "../types/props";
import type { Show } from "../types/show";

const API_URL = "https://api.tvmaze.com/shows";
const TVMAZE_BATCHES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
const SHOWS_PER_PAGE = 25;

// página da listagem
export default function ShowsPage({ watchlist, onToggle }: WatchlistProps) {
  // o estado de um pedido pode variar entre a carregar, erro e dados obtidos
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [shows, setShows] = useState<Show[]>([]);

  // muda quando carrega em "Tentar novamente" e volta a correr o efeito
  const [reloadKey, setReloadKey] = useState(0);

  // pesquisa e filtro: "" quer dizer sem pesquisa / todos os géneros
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    // permite cancelar o pedido se o componente sair do ecrã antes de terminar
    const controller = new AbortController();

    async function loadShows() {
      try {
        const batches = await Promise.all(
          TVMAZE_BATCHES.map(async (page) => {
            const response = await fetch(`${API_URL}?page=${page}`, {
              signal: controller.signal,
            });

            if (!response.ok) {
              throw new Error(`O servidor do TVMaze respondeu com o erro ${response.status}.`);
            }

            return (await response.json()) as Show[];
          }),
        );
        setShows(batches.flat());
      } catch (err) {
        if (controller.signal.aborted) return;

        if (err instanceof TypeError) {
          setError("Não foi possível ligar ao servidor. Verifica a ligação à internet.");
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Ocorreu um erro inesperado.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadShows();

    // corre quando o componente sai do ecrã
    return () => controller.abort();
  }, [reloadKey]);

  function handleRetry() {
    setError(null);
    setLoading(true);
    setReloadKey((key) => key + 1);
  }

  function handleClearFilters() {
    setQuery("");
    setGenre("");
    setCurrentPage(1);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // todos os géneros das séries, sem repetidos (Set) e por ordem alfabética
  const genres = [...new Set(shows.flatMap((show) => show.genres))].sort();

  // os dois filtros juntos: a série tem de ter o texto no nome E o género escolhido
  const search = query.trim().toLowerCase();
  const visibleShows = shows.filter(
    (show) =>
      show.name.toLowerCase().includes(search) && (genre === "" || show.genres.includes(genre)),
  );
  const pageCount = Math.ceil(visibleShows.length / SHOWS_PER_PAGE);
  const pageShows = visibleShows.slice(
    (currentPage - 1) * SHOWS_PER_PAGE,
    currentPage * SHOWS_PER_PAGE,
  );
  const paginationItems: (number | "ellipsis")[] =
    pageCount <= 7
      ? Array.from({ length: pageCount }, (_, index) => index + 1)
      : currentPage <= 4
        ? [1, 2, 3, 4, 5, "ellipsis", pageCount]
        : currentPage >= pageCount - 3
          ? [1, "ellipsis", ...Array.from({ length: 5 }, (_, index) => pageCount - 4 + index)]
          : [
              1,
              "ellipsis",
              currentPage - 2,
              currentPage - 1,
              currentPage,
              currentPage + 1,
              currentPage + 2,
              "ellipsis",
              pageCount,
            ];
  const hasFilters = search !== "" || genre !== "";

  return (
    <div className="min-h-screen bg-[#070708] font-[Archivo,system-ui,sans-serif] text-[#F4F1EA]">
      <section className="mx-auto flex max-w-310 flex-col gap-7 px-4 py-14 sm:px-6 sm:py-24">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-4xl leading-none font-medium tracking-[-0.045em] sm:text-[56px]">
            Todas as séries
          </h1>
          <p className="max-w-115 text-[#9C988F]">
            Pesquisa pelo nome e filtra por género. Os dois filtros funcionam juntos.
          </p>
        </div>

        {loading && <Loading message="A carregar séries…" />}

        {!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {!loading && !error && (
          <>
            <div className="flex flex-col items-center gap-4">
              <SearchBar
                value={query}
                onChange={(value) => {
                  setQuery(value);
                  setCurrentPage(1);
                }}
              />
              <GenreFilter
                genres={genres}
                selected={genre}
                onSelect={(value) => {
                  setGenre(value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="flex min-h-11 items-center justify-between gap-3 border-b border-[#1E1E21] pb-3.5">
              <p className="text-[15px] text-[#9C988F]">
                <strong className="font-semibold text-[#F4F1EA]">{visibleShows.length}</strong>{" "}
                {visibleShows.length === 1 ? "série" : "séries"}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="h-11 cursor-pointer rounded-full border border-[#2A2A2D] px-4 text-sm font-semibold hover:bg-[#141416] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF]"
                >
                  Limpar filtros
                </button>
              )}
            </div>

            {visibleShows.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-18 text-center">
                <span aria-hidden="true" className="text-[120px] leading-[0.8] font-thin font-stretch-[62%] text-[#4A4844]">
                  00
                </span>
                <p className="text-[28px] font-medium tracking-[-0.03em]">Nenhuma série corresponde à pesquisa.</p>
              </div>
            ) : (
              <>
                <ShowGrid shows={pageShows} watchlist={watchlist} onToggle={onToggle} />
                {pageCount > 1 && (
                  <nav
                    aria-label="Paginação das séries"
                    className="flex flex-wrap items-center justify-center gap-2"
                  >
                    {paginationItems.map((item, index) => {
                      if (item === "ellipsis") {
                        return (
                          <span
                            key={`ellipsis-${index}`}
                            aria-hidden="true"
                            className="px-1 text-[#9C988F]"
                          >
                            …
                          </span>
                        );
                      }

                      const page = item;
                      const isCurrentPage = page === currentPage;

                      return (
                        <button
                          key={page}
                          type="button"
                          aria-label={`Página ${page}`}
                          aria-current={isCurrentPage ? "page" : undefined}
                          onClick={() => handlePageChange(page)}
                          className={`h-11 min-w-11 cursor-pointer rounded-full border px-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] ${
                            isCurrentPage
                              ? "border-[#F4F1EA] bg-[#F4F1EA] text-[#070708]"
                              : "border-[#2A2A2D] text-[#D6D2C9] hover:border-[#3A3A3E] hover:bg-[#141416]"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === pageCount}
                      className="h-11 cursor-pointer rounded-full border border-[#2A2A2D] px-4 text-sm font-semibold text-[#D6D2C9] hover:border-[#3A3A3E] hover:bg-[#141416] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Próximo
                    </button>
                  </nav>
                )}
              </>
            )}
          </>
        )}
      </section>
    </div>
  );
}
