import { Link } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import { useTaskContext } from "../context/TaskContext";
import ReactorRing from "../components/ReactorRing";

const CATEGORIES = [
  { key: "daily", label: "Daily Ops", to: "/daily", accent: "cyan" },
  { key: "monthly", label: "Monthly Campaign", to: "/monthly", accent: "gold" },
  { key: "yearly", label: "Year-Long Directive", to: "/yearly", accent: "crimson" },
];

function CategorySummary({ category, label, to, accent }) {
  const { stats, loading } = useTasks(category);
  const ring = accent === "gold" ? "text-gold" : accent === "crimson" ? "text-crimson" : "text-cyan";

  return (
    <Link
      to={to}
      className="group flex items-center gap-4 rounded-xl border border-line/60 bg-panel/60 p-5 transition-all hover:border-cyan/50 hover:bg-panel-2/60"
    >
      <ReactorRing percent={loading ? 0 : stats.percent} size={72} />
      <div className="flex-1">
        <p className={`font-hud text-xs font-semibold uppercase tracking-widest ${ring}`}>{label}</p>
        <p className="mt-1 font-display text-lg font-bold text-text">
          {loading ? "…" : `${stats.done}/${stats.total} cleared`}
        </p>
      </div>
      <span className="font-hud text-muted transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}

export default function Dashboard() {
  const { activeUser, friendName } = useTaskContext();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero */}
      <section className="relative mb-10 overflow-hidden rounded-2xl border border-line/60 bg-panel/60 px-6 py-10 hud-grid sm:px-10 sm:py-14">
        <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-cyan/10 blur-3xl float-y" />
        <div className="absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-gold/10 blur-3xl float-y [animation-delay:1.5s]" />
        <p className="relative font-hud text-xs uppercase tracking-[0.35em] text-cyan">
          {activeUser === "me" ? "Welcome back, Operative" : `Welcome back, ${friendName}`}
        </p>
        <h1 className="relative mt-2 max-w-xl font-display text-4xl font-extrabold leading-tight tracking-wide text-text sm:text-5xl">
          Suit up. <span className="text-gold text-glow-gold">Clear</span> today's objectives.
        </h1>
        <p className="relative mt-3 max-w-md font-hud text-sm text-muted">
          Track daily, monthly, and year-long missions with your ally — every cleared
          objective powers up the reactor.
        </p>
      </section>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-hud text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          Mission Categories
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {CATEGORIES.map((c) => (
          <CategorySummary key={c.key} category={c.key} label={c.label} to={c.to} accent={c.accent} />
        ))}
      </div>
    </div>
  );
}
