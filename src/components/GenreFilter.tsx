interface GenreFilterProps {
  genres: string[];
  selected: string; // "" quer dizer "Todos"
  onSelect: (genre: string) => void;
}

// botões de género; o ativo fica creme e tem aria-pressed="true"
// no telemóvel ficam numa fila que se arrasta para o lado; a partir de sm partem em várias linhas
export default function GenreFilter({ genres, selected, onSelect }: GenreFilterProps) {
  // "Todos" é o valor "" e vem sempre em primeiro
  const options = [{ value: "", label: "Todos" }, ...genres.map((genre) => ({ value: genre, label: genre }))];

  return (
    <div
      role="group"
      aria-label="Género"
      className="-mx-4 flex gap-2 self-stretch overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
    >
      {options.map((option) => {
        const active = option.value === selected;
        return (
          <button
            key={option.label}
            type="button"
            onClick={() => onSelect(option.value)}
            aria-pressed={active}
            className={`h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] ${
              active
                ? "border-[#F4F1EA] bg-[#F4F1EA] text-[#070708]"
                : "border-[#2A2A2D] text-[#D6D2C9] hover:border-[#3A3A3E]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
