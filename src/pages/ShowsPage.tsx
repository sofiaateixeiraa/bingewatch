import { useEffect, useState } from "react";
import { Link } from "react-router";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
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

  return (
    <div className="min-h-screen bg-[#070708] font-[Archivo,system-ui,sans-serif] text-[#F4F1EA]">
      <section className="mx-auto flex max-w-310 flex-col gap-7 px-4 py-14 sm:px-6 sm:py-24">
        <Link
          to="/watchlist"
          className="self-end rounded-full border border-[#3A3A3E] px-4 py-2 text-sm font-medium hover:bg-[#141416] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF]"
        >
          A minha lista ({watchlist.length})
        </Link>
        <h1 className="text-center text-4xl leading-none font-medium tracking-[-0.045em] sm:text-[56px]">
          Todas as séries
        </h1>

        {loading && <Loading message="A carregar séries…" />}

        {!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {!loading && !error && (
          <>
            <p className="border-b border-[#1E1E21] pb-3.5 text-[15px] text-[#9C988F]">
              <strong className="font-semibold text-[#F4F1EA]">{shows.length}</strong>{" "}
              {shows.length === 1 ? "série" : "séries"}
            </p>
            <ShowGrid shows={shows} watchlist={watchlist} onToggle={onToggle} />
          </>
        )}
      </section>
    </div>
  );
}
