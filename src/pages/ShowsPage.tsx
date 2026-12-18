import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import GenreFilter from "../components/GenreFilter";
import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar";
import ShowGrid from "../components/ShowGrid";
import type { WatchlistProps } from "../types/props";
import type { Show } from "../types/show";

const API_URL = "https://api.tvmaze.com/shows?page=0";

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

  useEffect(() => {
    // permite cancelar o pedido se o componente sair do ecrã antes de terminar
    const controller = new AbortController();

    async function loadShows() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`O servidor do TVMaze respondeu com o erro ${response.status}.`);
        }

        const data: Show[] = await response.json();
        setShows(data);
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
  }

  // todos os géneros das séries, sem repetidos (Set) e por ordem alfabética
  const genres = [...new Set(shows.flatMap((show) => show.genres))].sort();

  // os dois filtros juntos: a série tem de ter o texto no nome E o género escolhido
  const search = query.trim().toLowerCase();
  const visibleShows = shows.filter(
    (show) =>
      show.name.toLowerCase().includes(search) && (genre === "" || show.genres.includes(genre)),
  );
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
              <SearchBar value={query} onChange={setQuery} />
              <GenreFilter genres={genres} selected={genre} onSelect={setGenre} />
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
              <ShowGrid shows={visibleShows} watchlist={watchlist} onToggle={onToggle} />
            )}
          </>
        )}
      </section>
    </div>
  );
}
