"use client";

import { motion } from "framer-motion";

const words = [
  "Anchetas",
  "✦",
  "Flores y Arreglos",
  "✦",
  "Kits de Pareja",
  "✦",
  "Experiencias Premium",
  "✦",
  "Hecho con amor en Colombia",
  "✦",
  "Entregas en todo el país",
  "✦",
];

/**
 * Cinta horizontal infinita — un detalle moderno (al estilo Stripe/Linear)
 * que le da movimiento constante y sutil a la página sin distraer.
 */
export default function Marquee() {
  const loop = [...words, ...words];
  return (
    <div className="relative bg-burgundy py-5 overflow-hidden border-y border-pearl/10">
      <motion.div
        className="flex gap-10 whitespace-nowrap font-display italic text-lg sm:text-xl text-pearl/70"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {loop.map((w, i) => (
          <span
            key={i}
            className={w === "✦" ? "text-gold not-italic" : "text-pearl/70"}
          >
            {w}
          </span>
        ))}
      </motion.div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-burgundy to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-burgundy to-transparent" />
    </div>
  );
}
