"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

// Pequeños elementos flotantes que le dan vida y calidez al hero —
// como confeti emocional, sutil pero juguetón.
const floaters = [
  { symbol: "♡", top: "18%", left: "12%", size: "text-3xl", color: "text-crimson/30", duration: 7 },
  { symbol: "✦", top: "28%", left: "82%", size: "text-2xl", color: "text-gold/50", duration: 5.5 },
  { symbol: "♡", top: "68%", left: "8%", size: "text-2xl", color: "text-blush", duration: 6.5 },
  { symbol: "✦", top: "76%", left: "88%", size: "text-3xl", color: "text-crimson/20", duration: 8 },
  { symbol: "♡", top: "12%", left: "70%", size: "text-xl", color: "text-gold/40", duration: 6 },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });
  const glowLeft = useTransform(sx, (v) => `${v * 100}%`);
  const glowTop = useTransform(sy, (v) => `${v * 100}%`);

  return (
    <section
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width);
        my.set((e.clientY - rect.top) / rect.height);
      }}
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-gradient-to-br from-blush via-pearl to-champagne"
    >
      {/* Glow cálido de fondo — "respira" lentamente */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(215,38,56,0.10),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(212,175,55,0.14),transparent_55%)]"
        animate={{
          backgroundPosition: ["0% 0%, 0% 0%", "8% 6%, -6% -8%", "0% 0%, 0% 0%"],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundSize: "140% 140%, 140% 140%" }}
      />

      {/* Resplandor que sigue al cursor — efecto "spotlight" sutil */}
      <motion.div
        className="absolute w-[36rem] h-[36rem] rounded-full pointer-events-none mix-blend-soft-light hidden sm:block"
        style={{
          left: glowLeft,
          top: glowTop,
          x: "-50%",
          y: "-50%",
          background:
            "radial-gradient(circle, rgba(215,38,56,0.18) 0%, rgba(212,175,55,0.10) 45%, transparent 72%)",
        }}
      />

      {/* Elementos flotantes animados */}
      {floaters.map((f, i) => (
        <motion.span
          key={i}
          className={`absolute select-none pointer-events-none font-display ${f.size} ${f.color}`}
          style={{ top: f.top, left: f.left }}
          animate={{ y: [0, -22, 0], rotate: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: f.duration, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
        >
          {f.symbol}
        </motion.span>
      ))}

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          className="font-body text-[12px] sm:text-xs tracking-luxe uppercase text-crimson font-medium mb-6 bg-pearl/50 backdrop-blur-md border border-white/50 rounded-full px-5 py-2 shadow-floating"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          ✦ Kits experienciales · Joyería · Momentos para recordar ✦
        </motion.p>

        <h1 className="font-display text-burgundy text-5xl sm:text-7xl lg:text-[5.75rem] leading-[1.08] tracking-tight max-w-4xl [text-shadow:0_2px_24px_rgba(139,30,63,0.10)]">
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
            Es{" "}
            <span className="italic text-crimson relative inline-block">
              complicidad
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                height="10"
                viewBox="0 0 200 10"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 1.2, ease }}
              >
                <motion.path
                  d="M2 7 Q 100 -2 198 7"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>{" "}
            que se queda.
          </motion.span>
        </h1>

        <motion.p
          className="mt-8 max-w-xl text-burgundy/70 font-body text-base sm:text-lg leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease }}
        >
          Creamos experiencias sensoriales para parejas — pequeños rituales,
          joyería con significado y sorpresas que convierten lo cotidiano
          en algo que se queda en el corazón.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease }}
        >
          <Magnetic>
            <motion.a
              href="#colecciones"
              whileHover={{ scale: 1.045, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-block font-body text-sm font-medium bg-crimson text-pearl rounded-full px-8 py-4 shadow-glow-crimson hover:bg-burgundy transition-colors transition-elevate"
            >
              🎁 Descubre tu kit perfecto
            </motion.a>
          </Magnetic>
          <Magnetic>
            <motion.a
              href="#parejas"
              whileHover={{ scale: 1.045, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-block font-body text-sm font-medium text-burgundy bg-pearl/60 backdrop-blur-md border border-white/60 rounded-full px-8 py-4 shadow-floating hover:bg-pearl transition-colors transition-elevate"
            >
              Ver historias reales
            </motion.a>
          </Magnetic>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-burgundy/50 text-[11px] tracking-luxe uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          ↓ Descubre la experiencia
        </motion.span>
      </motion.div>
    </section>
  );
}
