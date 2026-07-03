import { useTasks } from "../hooks/useTasks";
import { useTaskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import StatsBar from "../components/StatsBar";

/**
 * Generic template for the Daily / Monthly / Yearly pages.
 * Each page just passes its category + heading copy; all data logic
 * lives in useTasks.
 */
export default function CategoryPage({ category, title, subtitle, onTaskCompleted }) {
  const { friendName } = useTaskContext();
  const { tasks, loading, stats, assigneeFilter, setAssigneeFilter, addTask, toggleTask, removeTask } =
    useTasks(category);

  async function handleToggle(id, done) {
    await toggleTask(id, done);
    if (done) {
      const task = tasks.find((t) => t.id === id);
      onTaskCompleted?.(task?.title || "Objective");
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-hud text-xs uppercase tracking-[0.3em] text-cyan">{subtitle}</p>
          <h1 className="font-display text-3xl font-extrabold tracking-wide text-text">{title}</h1>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-line/60 bg-panel/60 p-1">
          {["all", "me", "friend"].map((val) => (
            <button
              key={val}
              onClick={() => setAssigneeFilter(val)}
              className={`rounded-full px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-widest transition-all ${
                assigneeFilter === val ? "bg-gold text-void" : "text-muted hover:text-text"
              }`}
            >
              {val === "all" ? "All" : val === "me" ? "You" : friendName}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <StatsBar stats={stats} label={title} />
      </div>

      <div className="mb-6">
        <TaskForm onAdd={addTask} defaultCategory={category} />
      </div>

      <TaskList tasks={tasks} loading={loading} onToggle={handleToggle} onDelete={removeTask} />
    </div>
  );
}
