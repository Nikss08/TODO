import TaskCard from "./TaskCard";

export default function TaskList({ tasks, loading, onToggle, onDelete }) {
  if (loading) {
    return (
      <ul className="space-y-3">
        {[1, 2, 3].map((i) => (
          <li key={i} className="h-[76px] animate-pulse rounded-xl border border-line/50 bg-panel/50" />
        ))}
      </ul>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-line/60 bg-panel/30 px-6 py-14 text-center">
        <p className="font-display text-lg tracking-wide text-text">No active objectives</p>
        <p className="mt-1 font-hud text-sm text-muted">Log a new mission below to get started.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
