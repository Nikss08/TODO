import CategoryPage from "./CategoryPage";
import { formatToday } from "../utils/dateHelpers";

export default function DailyTasks({ onTaskCompleted }) {
  return (
    <CategoryPage
      category="daily"
      title="Daily Ops"
      subtitle={formatToday()}
      onTaskCompleted={onTaskCompleted}
    />
  );
}
