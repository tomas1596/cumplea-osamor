import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const PLACEHOLDER_TEXT = `No fue un plan.
No fue algo que estuviera buscando.

El 17 de marzo de 2025, él le mandó un TikTok… como quien no espera nada.
Pero desde ese momento, sin darse cuenta, algo empezó a cambiar.

Porque no era una charla más.
No era alguien más.

Había algo en ella…
en su forma de ser, en lo graciosa que era, en su intensidad tan parecida a la de él, en lo hermosa que le parecía incluso sin haberla visto en persona todavía.

Y por primera vez en mucho tiempo, se sentía siendo él mismo… sin filtros, sin esfuerzo.

Como si sin buscarlo… la hubiera encontrado.

El tiempo pasó, pero en realidad… todo se sintió rápido.

Hasta que llegó el día de verla.
Y ahí entendió todo.

Los nervios no eran normales.
No era ansiedad común.

Era algo más.

Estaba esperándola en la terminal, pero no podía quedarse quieto.
Miraba todo el tiempo, esperando ese momento.

Y cuando la vio bajar del micro…
le impactó.

No solo por lo hermosa que era.
Sino por lo que generaba.

Porque en medio de todos esos nervios, de todo lo que sentía…
ella simplemente le tocó el brazo.

Y todo se calmó.

Como si ese gesto chiquito hubiera acomodado todo adentro suyo.

Como si, sin decir nada…
le hubiera hecho sentir que estaba en casa.

Desde ese momento, ya no hubo dudas.

No importaba la distancia.
No importaba nada.

Porque cuando alguien decide subirse a un colectivo y decir
“yo voy a verte”…

no es un detalle menor.

Es una elección, la elección de ella, de ir a verlo.
Sin importar el tiempo, el esfuerzo, la distancia.

Y él lo sintió así.

Sintió que ella también quería.
Que también le importaba.

Que no era solo él.

Ese primer fin de semana juntos no fue perfecto…
fue real.

Y eso lo hizo inolvidable.

Pero hubo un momento que se le quedó grabado más que cualquier otro.

Cuando ella se tenía que ir.

Se acostó arriba de él en el auto, lo abrazó…
y se durmió ahí.

Como si no existiera el tiempo.
Como si no hubiera despedida.

Como si ese lugar…
fuera el mejor lugar donde podía estar.

Y él entendió todo otra vez.

Que no era solo lo que pasaba cuando estaban despiertos.
Sino también en esos silencios… en esos gestos… en esos momentos que no se explican.

Con el tiempo, nada cambió…
y al mismo tiempo, cambió todo.

Porque sigue sintiendo lo mismo.

Los nervios antes de verla.
La ansiedad en el camino.
Esa sensación de que cada encuentro es como la primera vez.

Y en un mundo donde todo se vuelve costumbre…
ella nunca lo fue.

Ella le da paz.

Pero también le mueve todo.

Lo hace feliz.
Lo hace pensar en un futuro.
Le da ganas de apostar, de quedarse, de construir.

De pelear por lo que tienen.

Porque incluso en lo difícil…
él la sigue eligiendo.

Hay cosas que no se explican fácil.

Como lo que siente cuando recibe su mensaje a la mañana.
O cuando se queda hablando con ella hasta dormirse.

Porque no es solo el mensaje.

Es que sea ella.

Y hay algo más…

Algo que él sabe, aunque no siempre lo diga con palabras.

Ella no es especial por algo puntual.

No es una sola cosa.

Es todo.

Su forma de amar.
Su intensidad.
Su manera de estar.
Cómo lo apoya, cómo lo empuja, cómo le enseña sin darse cuenta.

Es su esencia.

Es ella.

Y por eso, cuando piensa en el futuro…
no lo piensa solo.

Se lo imagina con ella.

En todo.

En lo simple.
En lo importante.
En lo cotidiano.
En lo que todavía no pasó.

En un “todo” que solo tiene sentido si es juntos.

Porque si algo tiene claro…
es que no quiere una parte.

La quiere a ella en todo.

Y quizás no fue casualidad.

Quizás ese mensaje, ese día, ese momento…

eran solo el inicio de algo que ya estaba destinado a pasar.

Algo que iba a llegar de una forma u otra.

Y si en algún momento ella le vuelve a preguntar:

“¿Vos me amás?”

La respuesta va a seguir siendo la misma.

Siempre.

Porque entre todas las posibilidades, entre todos los caminos…

él la volvería a elegir.

Una y otra vez.

Y si todo esto empezó con un simple mensaje…
con algo tan chico, tan inesperado…

entonces quizás nunca fue casualidad.

Quizás, de alguna forma, ya se estaban buscando.

Como si en algún momento, mucho antes de ese 17 de marzo…
algo ya la estuviera esperando a ella.

Y si esta historia tuviera que empezar de nuevo, en cualquier otro tiempo…

él no cambiaría nada.

Solo volvería a encontrarla.

A vos…
en 2000 años…
y en todos los que hagan falta.

Y si esta historia tenía que pasar…

entonces lo único que quiere
es seguir escribiéndola con ella.

Siempre nosotros. 💘`;

const NarrativeSection = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < PLACEHOLDER_TEXT.length) {
        setDisplayedText(PLACEHOLDER_TEXT.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [started]);

  const paragraphs = displayedText.split("\n\n");

  return (
    <section className="relative px-4 py-20 sm:px-6" ref={ref}>
      {/* Floating hearts background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-float text-romantic-heart/20"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 4}s`,
              fontSize: `${12 + Math.random() * 16}px`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      <motion.div
        className="glass-card mx-auto max-w-lg rounded-2xl p-6 sm:p-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {paragraphs.map((p, i) => (
          <p
            key={i}
            className="mb-6 font-handwritten text-lg leading-relaxed text-foreground/90 sm:text-xl"
          >
            {p}
          </p>
        ))}
        <span className="inline-block h-5 w-0.5 animate-pulse bg-primary/60" />
      </motion.div>
    </section>
  );
};

export default NarrativeSection;
