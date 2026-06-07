"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const pillars = [
  { emoji: "📦", title: "El kit físico", desc: "Cada caja trae un código que activa tu acceso a la app." },
  { emoji: "🎯", title: "Retos semanales", desc: "Activaciones divertidas para vivir en pareja, juntos." },
  { emoji: "🎰", title: "Sorteos exclusivos", desc: "Cenas, viajes y joyería — solo para miembros activos." },
  { emoji: "💝", title: "Regalo sorpresa", desc: "Compra para tu pareja sin que lo vea venir." },
];

export default function Ecosystem() {
  return (
    <section id="ecosistema" className="bg-pearl py-28 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3">
            ✦ El ecosistema Qué Detalle
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight mb-6 text-burgundy">
            El regalo es solo el inicio.{" "}
            <span className="italic text-crimson">La experiencia sigue en tu bolsillo.</span>
          </h2>
          <p className="text-burgundy/70 leading-relaxed mb-8 max-w-md">
            Cada kit conecta con nuestra app — retos, sorteos y momentos
            diseñados para que sigan viviendo algo nuevo, juntos, mucho
            después de abrir la caja.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ x: 6, y: -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 22 }}
                  className="flex items-start gap-3 bg-champagne/50 rounded-2xl p-4 shadow-soft hover:shadow-floating transition-elevate border border-white/40"
                >
                  <span className="text-2xl">{p.emoji}</span>
                  <div>
                    <p className="font-display text-base text-burgundy">{p.title}</p>
                    <p className="text-xs text-burgundy/60 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <motion.a
            href="#"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 22 }}
            className="inline-block text-sm font-medium bg-burgundy text-pearl rounded-full px-8 py-4 shadow-floating hover:bg-crimson transition-colors transition-elevate"
          >
            📲 Mira la app en acción
          </motion.a>
        </Reveal>

        {/* Mock animado de teléfono mostrando la app */}
        <Reveal delay={0.15}>
          <div className="relative flex justify-center">
            <motion.div
              className="absolute w-72 h-72 rounded-full bg-blush/50 blur-3xl"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-64 sm:w-72 rounded-[2.5rem] border-[10px] border-burgundy bg-pearl shadow-elevated overflow-hidden"
            >
              <div className="bg-gradient-to-b from-blush to-champagne px-5 pt-7 pb-6">
                <p className="text-[10px] tracking-luxe uppercase text-burgundy/50 mb-1">Nuestro espacio</p>
                <p className="font-display text-lg text-burgundy">Valentina & Mateo 💍</p>
                <p className="text-[11px] text-burgundy/60 mt-1">Juntos hace 847 días</p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="mt-5 bg-pearl rounded-2xl p-4 shadow-floating"
                >
                  <p className="text-[10px] tracking-luxe uppercase text-crimson font-medium mb-1">Reto de la semana</p>
                  <p className="text-sm text-burgundy leading-snug">
                    "Cocinen juntos algo que nunca hayan probado 🍳"
                  </p>
                  <div className="mt-3 h-1.5 w-full bg-champagne rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-crimson rounded-full"
                      initial={{ width: "0%" }}
                      whileInView={{ width: "65%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="mt-3 flex items-center gap-2 bg-pearl rounded-2xl p-3 shadow-floating"
                >
                  <span className="text-xl">🎰</span>
                  <p className="text-xs text-burgundy">Sorteo activo: <span className="font-medium">Cena para dos</span></p>
                </motion.div>
              </div>
              <div className="h-10 bg-pearl flex items-center justify-center">
                <div className="w-24 h-1 rounded-full bg-burgundy/20" />
              </div>
            </motion.div>

            {/* Chips flotantes */}
            <motion.span
              className="hidden sm:inline-flex absolute -left-4 top-10 bg-gold text-burgundy text-xs font-medium rounded-full px-4 py-2 shadow-glow-gold"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              +120 puntos ✨
            </motion.span>
            <motion.span
              className="hidden sm:inline-flex absolute -right-2 bottom-16 bg-crimson text-pearl text-xs font-medium rounded-full px-4 py-2 shadow-glow-crimson"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              ¡Reto completado! 🎉
            </motion.span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
