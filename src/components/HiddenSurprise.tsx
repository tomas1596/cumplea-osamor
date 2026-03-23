import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HiddenSurprise = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="px-4 py-16 text-center">
      <button
        onClick={() => {
          if (navigator.vibrate) navigator.vibrate(50);
          setRevealed(true);
        }}
        className="font-cinematic text-sm italic tracking-wider text-muted-foreground/50 transition-colors active:text-primary"
      >
        No toques esto…
      </button>
      <AnimatePresence>
        {revealed && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-handwritten text-2xl text-primary glow-text">
              Te encontré. Y no te pienso soltar. 💙
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HiddenSurprise;
