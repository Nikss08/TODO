import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import DailyTasks from "../pages/DailyTasks";
import MonthlyTasks from "../pages/MonthlyTasks";
import YearlyTasks from "../pages/YearlyTasks";

/**
 * AppRouter — all client-side routes in one place.
 * `onTaskCompleted` is threaded down so any page can trigger the
 * celebration overlay when a task flips to done.
 */
export default function AppRouter({ onTaskCompleted }) {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/daily" element={<DailyTasks onTaskCompleted={onTaskCompleted} />} />
      <Route path="/monthly" element={<MonthlyTasks onTaskCompleted={onTaskCompleted} />} />
      <Route path="/yearly" element={<YearlyTasks onTaskCompleted={onTaskCompleted} />} />
      <Route path="*" element={<Dashboard />} />
    </Routes>
  );
}
