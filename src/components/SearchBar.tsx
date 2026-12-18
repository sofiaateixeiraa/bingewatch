interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

// input controlado: o valor vem do estado do ShowsPage e cada tecla volta para lá pelo onChange
export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-115">
      <label htmlFor="search" className="sr-only">
        Pesquisar séries
      </label>
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#9C988F"
        strokeWidth="2"
        strokeLinecap="round"
        className="pointer-events-none absolute top-1/2 left-4.5 -translate-y-1/2"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <input
        id="search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Pesquisar séries"
        className="h-12 w-full rounded-full border border-[#2A2A2D] bg-[#141416] pr-5 pl-11.5 text-[#F4F1EA] placeholder:text-[#85827B] focus:outline-2 focus:outline-offset-2 focus:outline-[#4C7DFF]"
      />
    </div>
  );
}
