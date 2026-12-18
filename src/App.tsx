import { useState } from "react";
import ShowsPage from "./pages/ShowsPage";
import type { Show } from "./types/show";

export default function App() {
  const [watchlist, setWatchlist] = useState<Show[]>([]);

  function handleToggle(show: Show) {
    setWatchlist((current) =>
      current.some((item) => item.id === show.id)
        ? current.filter((item) => item.id !== show.id)
        : [...current, show],
    );
  }

  return <ShowsPage watchlist={watchlist} onToggle={handleToggle} />;
}
