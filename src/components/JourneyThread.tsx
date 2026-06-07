"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * "El hilo que los une" — la firma visual de Qué Detalle.
 *
 * Un hilo de luz fijo en el borde derecho que crece con el scroll:
 * empieza pálido y frío (blush) arriba — el inicio del camino — y
 * termina cálido y dorado abajo — la conexión plena. Una pequeña
 * luz viaja en la punta, mostrando "dónde van" en el recorrido, y
 * se enciende con más fuerza al llegar a las historias reales.
 *
 * Es la narrativa de toda la marca condensada en un solo trazo:
 * cada pareja empieza en un punto y, con pequeños pasos constantes,
 * construye algo que brilla.
 */
export default function JourneyThread() {
  const { scrollYProgress } = useScroll();
  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const dotOpacity = useTransform(scrollYProgress, [0, 0.035], [0, 1]);
  const dotGlow = useTransform(scrollYProgress, [0.82, 1], [0.35, 1]);
  const dotScale = useTransform(scrollYProgress, [0.82, 1], [1, 1.6]);

  return (
    <div
      aria-hidden
      className="hidden lg:block fixed right-7 top-0 h-screen w-px z-40 pointer-events-none"
    >
      {/* Riel base — apenas perceptible, marca el camino completo desde el inicio */}
      <div className="absolute inset-0 bg-burgundy/[0.07]" />

      {/* El hilo que crece — degradado frío → cálido, el viaje de la pareja */}
      <motion.div
        className="absolute top-0 left-0 w-px bg-[linear-gradient(to_bottom,#f8c8dc_0%,#d72638_58%,#d4af37_100%)]"
        style={{ height: fillHeight }}
      />

      {/* La luz que viaja en la punta — "aquí van" */}
      <motion.div
        className="absolute left-1/2 w-2 h-2 rounded-full bg-gold"
        style={{ top: fillHeight, opacity: dotOpacity, x: "-50%", y: "-50%", scale: dotScale }}
      >
        <motion.span
          className="absolute -inset-1.5 rounded-full bg-gold blur-[7px]"
          style={{ opacity: dotGlow }}
        />
        <motion.span
          className="absolute -inset-3 rounded-full border border-gold/40"
          style={{ opacity: dotGlow }}
        />
      </motion.div>
    </div>
  );
}
