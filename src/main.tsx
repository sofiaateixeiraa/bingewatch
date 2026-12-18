import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import "./index.css";
import NavBar from "./components/NavBar";
import DetailPage from "./pages/DetailPage";
import ShowsPage from "./pages/ShowsPage";
import Wishlist from "./pages/Wishlist";
import type { Note } from "./types/note";
import type { Show } from "./types/show";

function AppRouter() {
  const [watchlist, setWatchlist] = useState<Show[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);

  function handleToggle(show: Show) {
    setWatchlist((current) =>
      current.some((item) => item.id === show.id)
        ? current.filter((item) => item.id !== show.id)
        : [...current, show],
    );
  }

  function handleAddNote(note: Note) {
    setNotes((current) => [...current, note]);
  }

  function handleRemoveNote(noteId: number) {
    setNotes((current) => current.filter((note) => note.id !== noteId));
  }

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-[#070708]">
        <NavBar watchlistCount={watchlist.length} />
        <Routes>
          <Route
            path="/"
            element={<ShowsPage watchlist={watchlist} onToggle={handleToggle} />}
          />
          <Route
            path="/shows/:id"
            element={<DetailPage watchlist={watchlist} onToggle={handleToggle} />}
          />
          <Route
            path="/watchlist"
            element={
              <Wishlist
                watchlist={watchlist}
                onToggle={handleToggle}
                notes={notes}
                onAddNote={handleAddNote}
                onRemoveNote={handleRemoveNote}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>,
);
