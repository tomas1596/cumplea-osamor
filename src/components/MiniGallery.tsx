import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpeg";
import gallery2 from "@/assets/gallery-2.jpeg";
import gallery3 from "@/assets/gallery-3.jpeg";

const images = [
  { src: gallery1, caption: "Nuestro primer momento juntos" },
  { src: gallery2, caption: "Las pequeñas cosas que importan" },
  { src: gallery3, caption: "Siempre de la mano" },
];

const MiniGallery = () => {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto flex max-w-lg flex-col gap-10">
        {images.map((img, i) => (
          <motion.div
            key={i}
            className="overflow-hidden rounded-xl"
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            viewport={{ once: true }}
          >
            <img
              src={img.src}
              alt={img.caption}
              className="w-full rounded-xl object-cover"
              loading="lazy"
              width={768}
              height={512}
            />
            <p className="mt-3 text-center font-handwritten text-lg text-muted-foreground">
              {img.caption}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MiniGallery;
