import ReactorRing from "./ReactorRing";

export default function StatsBar({ stats, label }) {
  return (
    <div className="flex items-center gap-5 rounded-xl border border-line/60 bg-panel/60 p-4">
      <ReactorRing percent={stats.percent} label={label} size={84} />
      <div className="flex-1">
        <p className="font-display text-2xl font-bold text-text">
          {stats.done}<span className="text-muted">/{stats.total}</span>
        </p>
        <p className="font-hud text-xs uppercase tracking-widest text-muted">Objectives cleared</p>
      </div>
    </div>
  );
}
