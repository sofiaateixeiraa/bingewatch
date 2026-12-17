import type { WatchlistProps } from "../types/props";
import type { Show } from "../types/show";
import ShowCard from "./ShowCard";

interface ShowGridProps extends WatchlistProps {
  shows: Show[];
}

// grid responsivo de cards
export default function ShowGrid({ shows, watchlist, onToggle }: ShowGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-9 md:grid-cols-4 lg:grid-cols-5">
      {shows.map((show) => (
        <ShowCard
          key={show.id}
          show={show}
          inList={watchlist.some((s) => s.id === show.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
