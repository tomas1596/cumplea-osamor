import { motion, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import coupleIntro from "@/assets/couple-intro.jpg";
import introAudio from "@/assets/intro.mp3";

interface IntroOverlayProps {
  visible: boolean;
  onOpen: () => void;
}

const IntroOverlay = ({ visible, onOpen }: IntroOverlayProps) => {
  const audio = useRef<HTMLAudioElement>(new Audio(introAudio));

  const handleOpen = () => {
    // Reproducir música
    if (audio.current) {
      audio.current.volume = 0.2; // bajo volumen
      audio.current.loop = true;   // loop continuo
      audio.current.play().catch(() => {
        console.log("Autoplay bloqueado, necesita interacción del usuario");
      });
    }

    // Llamar al onOpen que ya tenías
    onOpen();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Fondo difuminado */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${coupleIntro})`,
              filter: "blur(1.5px) brightness(0.35)",
            }}
          />
          <div className="absolute inset-0 bg-background/40" />

          {/* Contenido central */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <p className="font-cinematic text-lg tracking-widest text-foreground/70 italic">
              Tengo algo para vos… <br></br>Feliz cumpleaños mi amor 💙
            </p>
            <button
              onClick={handleOpen} // 🔹 botón ahora reproduce música
              className="rounded-full border border-primary/40 bg-primary/10 px-12 py-4 font-cinematic text-2xl tracking-wider text-primary backdrop-blur-sm transition-all duration-300 active:scale-95 glow-turquoise"
            >
              Abrime gordi
            </button>
          </motion.div>

          {/* Estrellas flotantes */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-primary/60 animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroOverlay;
