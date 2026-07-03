/**
 * ReactorRing — the "signature element" of the app: an arc-reactor style
 * circular progress ring used to show completion % for a task category.
 */
export default function ReactorRing({ percent = 0, size = 96, label }) {
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 reactor-pulse">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-line)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-cyan)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(.2,.8,.3,1)" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-display text-lg font-bold text-cyan text-glow-cyan">{percent}%</span>
        {label && <span className="font-hud text-[10px] uppercase tracking-widest text-muted">{label}</span>}
      </div>
    </div>
  );
}
