import { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

export default function TaskForm({ onAdd, defaultCategory }) {
  const { activeUser } = useTaskContext();
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState(new Date().toISOString().slice(0, 10));
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    await onAdd({
      title: title.trim(),
      notes: notes.trim(),
      priority,
      dueDate,
      assignee: activeUser,
      category: defaultCategory,
    });
    setTitle("");
    setNotes("");
    setPriority("medium");
    setSubmitting(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-line/60 bg-panel/60 p-4 sm:p-5"
    >
      <p className="mb-3 font-hud text-xs font-semibold uppercase tracking-[0.25em] text-muted">
        Log new objective
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Objective title…"
          required
          className="flex-1 rounded-lg border border-line/70 bg-void/60 px-3 py-2.5 font-hud text-sm text-text placeholder:text-muted/60 outline-none focus:border-cyan/60 focus:ring-1 focus:ring-cyan/40"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="rounded-lg border border-line/70 bg-void/60 px-3 py-2.5 font-hud text-sm text-text outline-none focus:border-cyan/60 focus:ring-1 focus:ring-cyan/40"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="rounded-lg border border-line/70 bg-void/60 px-3 py-2.5 font-hud text-sm text-text outline-none focus:border-cyan/60"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Briefing notes (optional)…"
        rows={2}
        className="mt-3 w-full resize-none rounded-lg border border-line/70 bg-void/60 px-3 py-2.5 font-hud text-sm text-text placeholder:text-muted/60 outline-none focus:border-cyan/60"
      />
      <button
        type="submit"
        disabled={submitting}
        className="mt-3 w-full rounded-lg bg-gold py-2.5 font-hud text-sm font-bold uppercase tracking-widest text-void transition-all hover:bg-gold-2 disabled:opacity-50 sm:w-auto sm:px-8"
      >
        {submitting ? "Logging…" : "Deploy Task"}
      </button>
    </form>
  );
}
