const PRIORITY_STYLES = {
  high: "border-crimson/50 text-crimson bg-crimson/10",
  medium: "border-gold/50 text-gold bg-gold/10",
  low: "border-cyan/50 text-cyan bg-cyan/10",
};

export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <li
      className={`group flex items-start gap-3 rounded-xl border bg-panel/70 p-4 transition-all ${
        task.done ? "border-line/40 opacity-60" : "border-line/70 hover:border-cyan/40"
      }`}
    >
      <button
        onClick={() => onToggle(task.id, !task.done)}
        aria-label={task.done ? "Mark task incomplete" : "Mark task complete"}
        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
          task.done
            ? "border-cyan bg-cyan text-void"
            : "border-line text-transparent hover:border-cyan"
        }`}
      >
        ✓
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className={`font-hud text-base font-semibold ${task.done ? "text-muted line-through" : "text-text"}`}>
            {task.title}
          </p>
          <span className={`rounded-full border px-2 py-0.5 font-hud text-[10px] uppercase tracking-widest ${PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium}`}>
            {task.priority}
          </span>
          {task.assignee === "friend" && (
            <span className="rounded-full border border-crimson/50 bg-crimson/10 px-2 py-0.5 font-hud text-[10px] uppercase tracking-widest text-crimson">
              Ally
            </span>
          )}
        </div>
        {task.notes && <p className="mt-1 text-sm text-muted">{task.notes}</p>}
        <p className="mt-1.5 font-hud text-[11px] uppercase tracking-widest text-muted/70">Due {task.dueDate}</p>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        className="shrink-0 rounded-lg px-2 py-1 font-hud text-xs text-muted opacity-0 transition-all hover:bg-crimson/10 hover:text-crimson group-hover:opacity-100"
      >
        ✕
      </button>
    </li>
  );
}
