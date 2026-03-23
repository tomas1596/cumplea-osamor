import { motion } from "framer-motion";

const FinalMessage = () => {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-6 py-20">
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        viewport={{ once: true }}
      >
          <p className="font-cinematic text-3xl font-light leading-relaxed tracking-wide text-foreground/90 glow-text sm:text-4xl">
          ¡Feliz cumpleaños mi amor!
        </p>
        <p className="font-cinematic text-3xl font-light leading-relaxed tracking-wide text-foreground/90 glow-text sm:text-4xl">
          Este es el primero de muchos juntos.
        </p>
        <p className="mt-6 font-handwritten text-xl text-primary">
          Te amo infinidades. 💙
        </p>
      </motion.div>
    </section>
  );
};

export default FinalMessage;
