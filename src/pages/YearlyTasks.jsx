import CategoryPage from "./CategoryPage";
import { currentYear } from "../utils/dateHelpers";

export default function YearlyTasks({ onTaskCompleted }) {
  return (
    <CategoryPage
      category="yearly"
      title="Year-Long Directive"
      subtitle={`${currentYear()} Roadmap`}
      onTaskCompleted={onTaskCompleted}
    />
  );
}
