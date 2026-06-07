"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import AnimatedCounter from "./AnimatedCounter";

export default function RaffleBanner() {
  return (
    <section className="bg-gradient-to-r from-crimson to-burgundy py-10 px-6 sm:px-10 relative overflow-hidden">
      <motion.span
        className="absolute -top-6 left-12 text-5xl text-pearl/10"
        animate={{ rotate: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        🎉
      </motion.span>
      <motion.span
        className="absolute -bottom-8 right-16 text-6xl text-pearl/10"
        animate={{ rotate: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      >
        🎁
      </motion.span>

      <Reveal className="relative max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <p className="text-[11px] tracking-luxe uppercase text-blush font-medium mb-2">
              🎰 Sorteo activo · Solo para miembros del ecosistema
            </p>
            <h3 className="font-display italic text-2xl sm:text-3xl text-pearl">
              Cena para dos + Detalle Edición Especial
            </h3>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="font-display text-3xl text-gold">
                <AnimatedCounter value={847} />
              </p>
              <p className="text-[10px] tracking-luxe uppercase text-pearl/60">parejas participando</p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl text-gold">
                <AnimatedCounter value={12} />
              </p>
              <p className="text-[10px] tracking-luxe uppercase text-pearl/60">días restantes</p>
            </div>
            <motion.a
              href="#colecciones"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="text-sm font-medium bg-pearl text-crimson rounded-full px-6 py-3 shadow-floating hover:bg-blush transition-colors transition-elevate"
            >
              Participar
            </motion.a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
