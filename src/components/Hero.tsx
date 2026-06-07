"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden bg-ink">
      {/* Fondo cinematográfico — placeholder con degradado hasta tener video de marca */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.16),transparent_55%),radial-gradient(circle_at_75%_75%,rgba(230,205,133,0.08),transparent_50%)]"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2.2, ease }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/70" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          className="font-body text-[11px] sm:text-xs tracking-luxe uppercase text-gold-soft mb-6"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          Kits experienciales · Joyería · Momentos de lujo
        </motion.p>

        <h1 className="font-display font-light tracking-tight text-cream text-5xl sm:text-7xl lg:text-8xl leading-[1.05] max-w-4xl">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
          >
            No es un regalo.
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
          >
            <span className="italic text-gold-soft">Es un momento</span> que se queda.
          </motion.span>
        </h1>

        <motion.p
          className="mt-8 max-w-xl text-cream/70 font-body text-base sm:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease }}
        >
          Transformamos lo cotidiano en experiencias sensoriales para parejas —
          piezas de joyería, kits de conexión y rituales pensados para quienes
          ya no quieren regalar lo de siempre.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05, ease }}
        >
          <a
            href="#colecciones"
            className="font-body text-xs tracking-luxe uppercase bg-gold text-ink rounded-full px-8 py-4 hover:bg-gold-soft transition-colors"
          >
            Encuentra el regalo perfecto
          </a>
          <a
            href="#ecosistema"
            className="font-body text-xs tracking-luxe uppercase text-cream border border-cream/30 rounded-full px-8 py-4 hover:border-cream transition-colors"
          >
            Descubre el ecosistema
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-cream/50 text-[10px] tracking-luxe uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          Desliza para descubrir
        </motion.span>
      </motion.div>
    </section>
  );
}
