import { useEffect, useState, useCallback } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
}

const TouchParticles = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  const handleTouch = useCallback((e: MouseEvent | TouchEvent) => {
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const newParticles = Array.from({ length: 3 }).map((_, i) => ({
      id: Date.now() + i,
      x: clientX + (Math.random() - 0.5) * 30,
      y: clientY + (Math.random() - 0.5) * 30,
    }));
    setParticles((prev) => [...prev.slice(-20), ...newParticles]);
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1500);
  }, []);

  useEffect(() => {
    window.addEventListener("click", handleTouch);
    window.addEventListener("touchstart", handleTouch, { passive: true });
    return () => {
      window.removeEventListener("click", handleTouch);
      window.removeEventListener("touchstart", handleTouch);
    };
  }, [handleTouch]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute animate-float-up text-primary/60"
          style={{ left: p.x, top: p.y, fontSize: "16px" }}
        >
          ✦
        </span>
      ))}
    </div>
  );
};

export default TouchParticles;
