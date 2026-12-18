import { Link } from "react-router";
import type { ShowCardProps } from "../types/props";

// cores para quando a série não tem imagem
const FALLBACK_TONES = ["#1B1F2E", "#2A1C24", "#1A2826", "#2B2219", "#22192C"];

// card de uma série com cartaz, nome, ano, canal, géneros, rating e botão da watchlist
export default function ShowCard({ show, inList, onToggle }: ShowCardProps) {
  const year = show.premiered?.slice(0, 4);
  const rating = show.rating.average;

  const meta = [year, show.network?.name, show.genres.slice(0, 2).join(", ")]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="flex flex-col gap-3">
      <Link
        to={`/shows/${show.id}`}
        className="relative flex aspect-2/3 flex-col justify-end overflow-hidden rounded-[18px] border border-[#222225] p-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF]"
        style={{ backgroundColor: FALLBACK_TONES[show.id % FALLBACK_TONES.length] }}
      >
        {show.image ? (
          <img
            src={show.image.medium}
            alt={`Cartaz da série ${show.name}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <span className="text-[22px] leading-none font-semibold tracking-[-0.035em] text-[#8A877F]">
            {show.name}
          </span>
        )}

        {show.status === "Running" && (
          <span className="absolute top-3 left-3 flex h-7 items-center gap-1.5 rounded-full bg-[#070708]/80 px-3 text-xs font-semibold">
            <span aria-hidden="true" className="size-1.75 rounded-full bg-[#4C7DFF]" />
            Em curso
          </span>
        )}

        {rating !== null && (
          <span className="relative mt-2.5 flex h-7 items-center gap-1 self-start rounded-full bg-[#070708]/80 px-3 text-xs font-semibold">
            <span aria-hidden="true" className="text-[#FF8A3D]">★</span>
            {rating}
          </span>
        )}
      </Link>

      <div className="flex flex-col gap-0.5">
        <Link to={`/shows/${show.id}`} className="leading-tight font-semibold tracking-[-0.01em] hover:underline">
          {show.name}
        </Link>
        <p className="text-sm text-[#9C988F]">{meta}</p>
      </div>

      <button
        type="button"
        onClick={() => onToggle(show)}
        aria-pressed={inList}
        className={`mt-auto flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-full text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] ${
          inList
            ? "bg-[#4C7DFF] text-[#070708]"
            : "text-[#F4F1EA] ring-1 ring-[#3A3A3E] ring-inset hover:bg-[#141416]"
        }`}
      >
        {inList ? (
          <>
            Na watchlist
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </>
        ) : (
          "Adicionar à watchlist"
        )}
      </button>
    </article>
  );
}
