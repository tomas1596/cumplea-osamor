import { useState } from "react";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const [light, setLight] = useState(false);

  const toggle = () => {
    setLight((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light-mode", next);
      return next;
    });
  };

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 left-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/60 backdrop-blur-sm transition-transform active:scale-90"
      aria-label="Toggle theme"
    >
      {light ? <Moon className="h-4 w-4 text-foreground" /> : <Sun className="h-4 w-4 text-foreground" />}
    </button>
  );
};

export default ThemeToggle;
