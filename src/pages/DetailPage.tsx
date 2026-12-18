import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import type { WatchlistProps } from "../types/props";
import type { Show } from "../types/show";

export default function DetailPage({ watchlist, onToggle }: WatchlistProps) {
  const { id } = useParams();
  const [show, setShow] = useState<Show | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const showId = Number(id);

    async function loadShow() {
      setLoading(true);
      setError(null);
      setShow(null);

      if (!id || !Number.isSafeInteger(showId) || showId <= 0) {
        setError("O ID da série não é válido.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`https://api.tvmaze.com/shows/${showId}`, {
          signal: controller.signal,
        });

        if (response.status === 404) {
          throw new Error("Não foi encontrada nenhuma série com este ID.");
        }
        if (!response.ok) {
          throw new Error(`O servidor do TVMaze respondeu com o erro ${response.status}.`);
        }

        const data: Show = await response.json();
        setShow(data);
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

    void loadShow();
    return () => controller.abort();
  }, [id, reloadKey]);

  const inWatchlist = show
    ? watchlist.some((item) => item.id === show.id)
    : false;
  const summary = show?.summary
    ? new DOMParser().parseFromString(show.summary, "text/html").body.textContent?.trim()
    : null;
  const details = show
    ? [
        show.premiered && `Estreia: ${show.premiered}`,
        show.ended && `Final: ${show.ended}`,
        show.runtime && `${show.runtime} min por episódio`,
        show.network?.name,
        show.language,
      ].filter(Boolean)
    : [];

  function handleRetry() {
    setReloadKey((key) => key + 1);
  }

  return (
    <main className="min-h-screen bg-[#070708] font-[Archivo,system-ui,sans-serif] text-[#F4F1EA]">
      <div className="mx-auto flex max-w-310 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
        <Link
          to="/"
          className="self-start text-sm text-[#9C988F] hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C7DFF]"
        >
          ← Voltar às séries
        </Link>

        {loading && <Loading message="A carregar detalhes…" />}
        {!loading && error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {!loading && show && (
          <article className="grid items-start gap-8 md:grid-cols-[minmax(240px,0.7fr)_minmax(0,1.3fr)] md:gap-12">
            <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[18px] border border-[#222225] bg-[#1B1F2E]">
              {show.image ? (
                <img
                  src={show.image.original}
                  alt={`Cartaz da série ${show.name}`}
                  className="aspect-2/3 w-full object-cover"
                />
              ) : (
                <div className="flex aspect-2/3 items-end p-6 text-3xl font-semibold text-[#9C988F]">
                  {show.name}
                </div>
              )}
            </div>

            <div className="flex flex-col items-start gap-6">
              <div className="flex flex-col gap-3">
                <p className="text-sm font-medium text-[#9C988F]">
                  {show.status}
                  {show.rating.average !== null && (
                    <span className="ml-3 text-[#F4F1EA]">
                      <span className="text-[#FF8A3D]">★</span> {show.rating.average}
                    </span>
                  )}
                </p>
                <h1 className="text-4xl leading-none font-medium tracking-[-0.045em] sm:text-6xl">
                  {show.name}
                </h1>
              </div>

              {details.length > 0 && (
                <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-[#9C988F]">
                  {details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}

              {show.genres.length > 0 && (
                <ul aria-label="Géneros" className="flex flex-wrap gap-2">
                  {show.genres.map((genre) => (
                    <li
                      key={genre}
                      className="rounded-full border border-[#3A3A3E] px-3 py-1 text-sm"
                    >
                      {genre}
                    </li>
                  ))}
                </ul>
              )}

              <button
                type="button"
                onClick={() => onToggle(show)}
                aria-pressed={inWatchlist}
                className={`flex h-11 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] ${
                  inWatchlist
                    ? "bg-[#4C7DFF] text-[#070708]"
                    : "text-[#F4F1EA] ring-1 ring-[#3A3A3E] ring-inset hover:bg-[#141416]"
                }`}
              >
                {inWatchlist ? "Na watchlist" : "Adicionar à watchlist"}
              </button>

              <section className="flex flex-col gap-3">
                <h2 className="text-xl font-semibold">Sinopse</h2>
                <p className="max-w-3xl leading-relaxed text-[#D6D2C9]">
                  {summary || "Não há sinopse disponível para esta série."}
                </p>
              </section>

              {show.officialSite && (
                <a
                  href={show.officialSite}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-[#9C988F] underline underline-offset-4 hover:text-[#F4F1EA]"
                >
                  Site oficial
                </a>
              )}
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
