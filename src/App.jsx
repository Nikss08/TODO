import { BrowserRouter } from "react-router-dom";
import { TaskProvider } from "./context/TaskContext";
import { useCelebration } from "./hooks/useCelebration";
import Navbar from "./components/Navbar";
import CelebrationOverlay from "./components/CelebrationOverlay";
import AppRouter from "./router/AppRouter";

export default function App() {
  const { activeCelebration, celebrate } = useCelebration();

  return (
    <TaskProvider>
      <BrowserRouter>
        <div className="min-h-screen hud-grid">
          <Navbar />
          <AppRouter onTaskCompleted={celebrate} />
          <CelebrationOverlay celebration={activeCelebration} />
        </div>
      </BrowserRouter>
    </TaskProvider>
  );
}
