import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const START_DATE = new Date("2025-03-17T00:00:00");

const TimeCounter = () => {
  const [elapsed, setElapsed] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = now.getTime() - START_DATE.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      setElapsed({ days, hours, minutes });
    };
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="px-4 py-20">
      <motion.div
        className="mx-auto max-w-md text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <p className="mb-8 font-cinematic text-xl italic tracking-wide text-foreground/70">
          Desde que empezó todo…
        </p>
        <div className="flex justify-center gap-6">
          {[
            { value: elapsed.days, label: "días" },
            { value: elapsed.hours, label: "horas" },
            { value: elapsed.minutes, label: "minutos" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <span className="font-cinematic text-4xl font-semibold text-primary glow-text sm:text-5xl">
                {item.value}
              </span>
              <span className="mt-2 text-sm tracking-wider text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default TimeCounter;
