import { Link } from "react-router";
import NoteForm from "../components/NoteForm";
import WatchListItem from "../components/WatchListItem";
import type { WatchlistPageProps } from "../types/props";

export default function Wishlist({
  watchlist,
  onToggle,
  notes,
  onAddNote,
  onRemoveNote,
}: WatchlistPageProps) {
  return (
    <main className="min-h-screen bg-[#070708] font-[Archivo,system-ui,sans-serif] text-[#F4F1EA]">
      <section className="mx-auto flex max-w-310 flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12">
        <Link
          to="/"
          className="self-start text-sm text-[#9C988F] hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C7DFF]"
        >
          ← Voltar às séries
        </Link>

        <header className="flex flex-col gap-3 border-b border-[#1E1E21] pb-6">
          <h1 className="text-4xl leading-none font-medium tracking-[-0.045em] sm:text-6xl">
            A minha lista
          </h1>
          <p className="text-[#9C988F]">
            {watchlist.length} {watchlist.length === 1 ? "série guardada" : "séries guardadas"}
          </p>
        </header>

        <section aria-labelledby="watchlist-heading" className="flex flex-col gap-4">
          <h2 id="watchlist-heading" className="text-2xl font-semibold">
            Séries guardadas
          </h2>
          {watchlist.length > 0 ? (
            <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {watchlist.map((show) => (
                <li key={show.id}>
                  <WatchListItem show={show} onRemove={onToggle} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-2xl border border-[#222225] bg-[#0D0D0F] p-5 text-[#9C988F]">
              Ainda não guardaste nenhuma série. Explora as séries e adiciona as tuas favoritas.
            </p>
          )}
        </section>

        <section aria-labelledby="notes-heading" className="flex flex-col gap-5">
          <div>
            <h2 id="notes-heading" className="text-2xl font-semibold">
              Notas pessoais
            </h2>
            <p className="mt-1 text-sm text-[#9C988F]">
              Guarda avaliações e comentários sobre as séries.
            </p>
          </div>

          <NoteForm onAddNote={onAddNote} />

          {notes.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {notes.map((note) => (
                <li
                  key={note.id}
                  className="flex flex-col gap-2 rounded-2xl border border-[#222225] bg-[#0D0D0F] p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-semibold">{note.showName}</h3>
                      <span className="text-sm text-[#9C988F]">
                        <span className="text-[#FF8A3D]">★</span> {note.score}/10
                      </span>
                      <span className="rounded-full border border-[#3A3A3E] px-3 py-1 text-xs text-[#9C988F]">
                        {note.status}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveNote(note.id)}
                      aria-label={`Remover nota sobre ${note.showName}`}
                      className="shrink-0 cursor-pointer rounded-full px-3 py-1 text-sm text-[#FF7A6B] hover:bg-[#251514] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF]"
                    >
                      Remover
                    </button>
                  </div>
                  <p className="leading-relaxed text-[#D6D2C9]">{note.comment}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#9C988F]">Ainda não adicionaste notas pessoais.</p>
          )}
        </section>
      </section>
    </main>
  );
}