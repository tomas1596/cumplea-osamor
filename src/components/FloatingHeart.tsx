import { useState, useCallback } from "react";
import { Heart } from "lucide-react";

const FloatingHeart = () => {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleTap = useCallback(() => {
    if (navigator.vibrate) navigator.vibrate(30);
    const newParticles = Array.from({ length: 5 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 60,
      y: (Math.random() - 0.5) * 30,
    }));
    setParticles((prev) => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1500);
  }, []);

  return (
    <button
      onClick={handleTap}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-romantic-heart/20 backdrop-blur-sm transition-transform active:scale-90"
      aria-label="Floating heart"
    >
      <Heart className="h-7 w-7 animate-pulse-heart text-romantic-heart" fill="currentColor" />
      {particles.map((p) => (
        <span
          key={p.id}
          className="pointer-events-none absolute animate-float-up text-romantic-heart"
          style={{ left: `calc(50% + ${p.x}px)`, top: `calc(50% + ${p.y}px)` }}
        >
          ♥
        </span>
      ))}
    </button>
  );
};

export default FloatingHeart;
