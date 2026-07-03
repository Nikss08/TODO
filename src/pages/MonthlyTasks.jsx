import CategoryPage from "./CategoryPage";
import { formatMonth } from "../utils/dateHelpers";

export default function MonthlyTasks({ onTaskCompleted }) {
  return (
    <CategoryPage
      category="monthly"
      title="Monthly Campaign"
      subtitle={formatMonth()}
      onTaskCompleted={onTaskCompleted}
    />
  );
}
