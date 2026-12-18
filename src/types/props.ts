import type { Note } from "./note";
import type { Show } from "./show";

// função criada no app que adiciona a série à lista ou a remove
export type ToggleShow = (show: Show) => void;

// showcard usado na listagem e na lista "watchlist"
export interface ShowCardProps {
  show: Show;
  inList: boolean;
  onToggle: ToggleShow;
}

// showspage e showdetailpage recebem do app
export interface WatchlistProps {
  watchlist: Show[];
  onToggle: ToggleShow;
}

// watchlistpage, lista pessoal e notas
export interface WatchlistPageProps extends WatchlistProps {
  notes: Note[];
  onAddNote: (note: Note) => void;
  onRemoveNote: (noteId: number) => void;
}
