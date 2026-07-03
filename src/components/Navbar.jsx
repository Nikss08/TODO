import { NavLink } from "react-router-dom";
import { useTaskContext } from "../context/TaskContext";

const links = [
  { to: "/", label: "Dashboard", icon: "◆" },
  { to: "/daily", label: "Daily", icon: "☀" },
  { to: "/monthly", label: "Monthly", icon: "▣" },
  { to: "/yearly", label: "Yearly", icon: "★" },
];

export default function Navbar() {
  const { activeUser, setActiveUser, friendName } = useTaskContext();

  return (
    <header className="sticky top-0 z-30 border-b border-line/60 bg-void/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-panel-2 ring-1 ring-cyan/40 reactor-pulse">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan" />
          </span>
          <div className="leading-tight">
            <p className="font-display text-sm tracking-[0.2em] text-text">MISSION LOG</p>
            <p className="font-hud text-[10px] uppercase tracking-[0.3em] text-muted">Ops Tracker</p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 rounded-full border border-line/60 bg-panel/60 p-1 sm:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 font-hud text-sm font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-gold text-void glow-gold"
                    : "text-muted hover:text-text"
                }`
              }
            >
              <span className="mr-1.5">{l.icon}</span>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 rounded-full border border-line/60 bg-panel/60 p-1">
          <button
            onClick={() => setActiveUser("me")}
            className={`rounded-full px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-widest transition-all ${
              activeUser === "me" ? "bg-cyan text-void glow-cyan" : "text-muted hover:text-text"
            }`}
          >
            You
          </button>
          <button
            onClick={() => setActiveUser("friend")}
            className={`rounded-full px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-widest transition-all ${
              activeUser === "friend" ? "bg-crimson text-void glow-crimson" : "text-muted hover:text-text"
            }`}
          >
            {friendName}
          </button>
        </div>
      </div>

      {/* mobile nav */}
      <nav className="flex items-center justify-around border-t border-line/60 bg-panel/60 sm:hidden">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-0.5 py-2 font-hud text-[11px] font-semibold tracking-wide ${
                isActive ? "text-gold" : "text-muted"
              }`
            }
          >
            <span>{l.icon}</span>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
