import { useState, useCallback, useRef } from "react";

const HYPE_LINES = [
  "MISSION COMPLETE",
  "TARGET NEUTRALIZED",
  "SUIT AT 100%",
  "OBJECTIVE CLEARED",
  "ARC REACTOR STABLE",
];

/**
 * useCelebration
 * Fires a short-lived "celebration" state whenever a task is completed.
 * Any component can call `celebrate()` and the CelebrationOverlay (mounted
 * once near the app root) will pick it up and animate.
 */
export function useCelebration() {
  const [activeCelebration, setActiveCelebration] = useState(null);
  const timeoutRef = useRef(null);

  const celebrate = useCallback((taskTitle) => {
    const line = HYPE_LINES[Math.floor(Math.random() * HYPE_LINES.length)];
    setActiveCelebration({ taskTitle, line, key: Date.now() });
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setActiveCelebration(null), 2200);
  }, []);

  return { activeCelebration, celebrate };
}
