import { useState, useEffect, useCallback, useMemo } from "react";
import { taskApi } from "../api/taskApi";

/**
 * useTasks(category)
 * Central data hook for a given task category ("daily" | "monthly" | "yearly" | "all").
 * Handles fetching, optimistic updates, and derived stats — pages just
 * consume this hook and stay dumb.
 */
export function useTasks(category = "all") {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assigneeFilter, setAssigneeFilter] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.getTasks({ category, assignee: assigneeFilter });
      setTasks(data);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [category, assigneeFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const addTask = useCallback(async (payload) => {
    const created = await taskApi.createTask({ ...payload, category });
    setTasks((prev) => [created, ...prev]);
    return created;
  }, [category]);

  const toggleTask = useCallback(async (id, done) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done } : t)));
    try {
      await taskApi.updateTask(id, { done });
    } catch {
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !done } : t)));
    }
  }, []);

  const removeTask = useCallback(async (id) => {
    const snapshot = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== id));
    try {
      await taskApi.deleteTask(id);
    } catch {
      setTasks(snapshot);
    }
  }, [tasks]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.done).length;
    const percent = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, percent };
  }, [tasks]);

  return {
    tasks,
    loading,
    error,
    stats,
    assigneeFilter,
    setAssigneeFilter,
    addTask,
    toggleTask,
    removeTask,
    reload: load,
  };
}
