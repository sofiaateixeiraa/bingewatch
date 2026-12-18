import { NavLink } from "react-router";
import logo from "../assets/logo.png";

interface NavBarProps {
  watchlistCount: number;
}

export default function NavBar({ watchlistCount }: NavBarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#222225] bg-[#070708]/95 backdrop-blur">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-310 items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <NavLink
          to="/"
          end
          className="shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4C7DFF]"
        >
          <img src={logo} alt="BingeWatch" className="h-9 w-auto" />
        </NavLink>

        <div className="flex items-center gap-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] ${
                isActive
                  ? "bg-[#1E1E21] text-[#F4F1EA]"
                  : "text-[#9C988F] hover:bg-[#141416] hover:text-[#F4F1EA]"
              }`
            }
          >
            Séries
          </NavLink>
          <NavLink
            to="/watchlist"
            className={({ isActive }) =>
              `rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF] ${
                isActive
                  ? "bg-[#1E1E21] text-[#F4F1EA]"
                  : "text-[#9C988F] hover:bg-[#141416] hover:text-[#F4F1EA]"
              }`
            }
          >
            A minha lista
            <span className="ml-1.5 text-[#4C7DFF]">{watchlistCount}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}