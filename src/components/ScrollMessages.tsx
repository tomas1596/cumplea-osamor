import { motion } from "framer-motion";

const messages = [
  "Sos lo mejor que me pasó.",
  "Cada día con vos es un regalo.",
  "Te elijo, hoy y siempre.",
  "Gracias por existir.",
];

const ScrollMessages = () => {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto flex max-w-md flex-col gap-16">
        {messages.map((msg, i) => (
          <motion.p
            key={i}
            className="text-center font-cinematic text-2xl italic tracking-wide text-foreground/80 sm:text-3xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            {msg}
          </motion.p>
        ))}
      </div>
    </section>
  );
};

export default ScrollMessages;
