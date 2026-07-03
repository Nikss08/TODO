import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const TaskContext = createContext(null);

/**
 * TaskProvider
 * Holds cross-page shared state: who is currently "active" (you or your
 * friend) and the friend's display name. Wrap the router with this once.
 */
export function TaskProvider({ children }) {
  const [activeUser, setActiveUser] = useLocalStorage("mission-log:active-user", "me");
  const [friendName, setFriendName] = useLocalStorage("mission-log:friend-name", "Friend");

  return (
    <TaskContext.Provider value={{ activeUser, setActiveUser, friendName, setFriendName }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTaskContext must be used inside <TaskProvider>");
  return ctx;
}
