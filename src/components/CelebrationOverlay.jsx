import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";

/**
 * CelebrationOverlay
 * Mounted once near the app root. Whenever `celebration` (from
 * useCelebration) changes, it fires a gold/cyan/crimson confetti burst
 * plus an original "repulsor blast" ring + hype-text card.
 *
 * NOTE: This uses an entirely original animation (CSS + canvas-confetti),
 * not copyrighted Marvel footage/GIFs — real Marvel/Iron Man video assets
 * can't be embedded here for IP reasons, so this recreates the same
 * "suit-powering-up" celebratory feeling with our own HUD art direction.
 */
export default function CelebrationOverlay({ celebration }) {
  const firedKey = useRef(null);

  useEffect(() => {
    if (!celebration || firedKey.current === celebration.key) return;
    firedKey.current = celebration.key;

    const colors = ["#FFB020", "#29F1FF", "#E23636", "#FFD873"];
    confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 42,
      origin: { y: 0.6 },
      colors,
      scalar: 1.1,
    });
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.7 },
      colors,
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.7 },
      colors,
    });
  }, [celebration]);

  if (!celebration) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
      <div className="relative flex flex-col items-center">
        {/* repulsor rings */}
        <span className="absolute h-40 w-40 rounded-full border-2 border-cyan repulsor-burst" />
        <span className="absolute h-40 w-40 rounded-full border-2 border-gold repulsor-burst [animation-delay:0.15s]" />

        <div className="suit-up-in relative rounded-2xl border border-gold/50 bg-panel/95 px-8 py-6 text-center glow-gold backdrop-blur">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-cyan/10 ring-2 ring-cyan reactor-pulse">
            <span className="h-5 w-5 rounded-full bg-cyan" />
          </div>
          <p className="font-display text-xl font-extrabold tracking-widest text-gold text-glow-gold">
            {celebration.line}
          </p>
          <p className="mt-1 max-w-xs font-hud text-sm text-text/90">
            "{celebration.taskTitle}" — cleared.
          </p>
        </div>
      </div>
    </div>
  );
}
