import { motion } from "framer-motion";

const chatMessages = [
  "Hola Pri",
  "Prefiero luchar por vos toda la vida, antes que arrepentirme y perderte",
  "Nunca pierdas tu esencia",
  "No me alcanzan las palabras para decirte lo que siento",
  "Sos el amor de mi vida",
  "Te amo muchisimo. 💙",
];

const ChatSection = () => {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto flex max-w-sm flex-col gap-3">
        {chatMessages.map((msg, i) => (
          <motion.div
            key={i}
            className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-primary/20 px-4 py-3 backdrop-blur-sm"
            initial={{ opacity: 0, x: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.4, delay: i * 0.12 }}
            viewport={{ once: true }}
          >
            <p className="text-sm text-foreground/90">{msg}</p>
          </motion.div>
        ))}
        <p className="mt-2 text-right text-xs text-muted-foreground">
          Ahora
        </p>
      </div>
    </section>
  );
};

export default ChatSection;
