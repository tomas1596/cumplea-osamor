import { motion } from "framer-motion";
import animeCouple from "@/assets/anime-couple.jpg";

const AnimeSection = () => {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
      >
        <img
          src={animeCouple}
          alt="Anime couple under starry sky"
          className="h-full w-full object-cover"
          width={768}
          height={1024}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
      </motion.div>

      <motion.h2
        className="relative z-10 px-6 text-center font-cinematic text-3xl font-light tracking-[0.25em] text-foreground/90 glow-text sm:text-4xl"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        viewport={{ once: true }}
      >
        To You, in 2000 Years
      </motion.h2>
    </section>
  );
};

export default AnimeSection;
