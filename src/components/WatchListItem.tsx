import { Link } from "react-router";
import type { Show } from "../types/show";
import type { ToggleShow } from "../types/props";

interface WatchListItemProps {
  show: Show;
  onRemove: ToggleShow;
}

export default function WatchListItem({ show, onRemove }: WatchListItemProps) {
  const metadata = [
    show.premiered?.slice(0, 4),
    show.network?.name,
    show.genres.slice(0, 2).join(", "),
  ]
    .filter((value): value is string => Boolean(value))
    .join(" · ");

  return (
    <article className="flex items-center gap-4 rounded-2xl border border-[#222225] bg-[#0D0D0F] p-3 sm:gap-5 sm:p-4">
      <Link
        to={`/shows/${show.id}`}
        aria-label={`Ver detalhes de ${show.name}`}
        className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-[#1B1F2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] sm:size-24"
      >
        {show.image ? (
          <img
            src={show.image.medium}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="flex h-full items-end p-2 text-xs font-semibold text-[#9C988F]">
            {show.name}
          </span>
        )}
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          to={`/shows/${show.id}`}
          className="font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF]"
        >
          {show.name}
        </Link>
        {metadata && <p className="mt-1 text-sm text-[#9C988F]">{metadata}</p>}
        <p className="mt-1 text-xs text-[#9C988F]">
          {show.status}
          {show.rating.average !== null && (
            <span className="ml-2">
              <span aria-hidden="true" className="text-[#FF8A3D]">★</span>{" "}
              {show.rating.average}
            </span>
          )}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onRemove(show)}
        aria-label={`Remover ${show.name} da watchlist`}
        className="shrink-0 cursor-pointer rounded-full px-3 py-2 text-sm text-[#FF7A6B] hover:bg-[#251514] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] sm:px-4"
      >
        <span className="hidden sm:inline">Remover</span>
        <span aria-hidden="true" className="sm:hidden">×</span>
      </button>
    </article>
  );
}