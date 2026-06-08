"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

/**
 * "La app" — ahora con cara de juego: un mapa de niveles tipo Duolingo/
 * Candy Crush, con un sendero serpenteante que conecta cada pilar como
 * una "etapa" que se desbloquea, una tarjeta de progreso de la pareja
 * (nivel, racha, puntos de conexión) y una recompensa final como trofeo.
 * La idea: que avanzar en la relación se sienta tan satisfactorio como
 * subir de nivel.
 */

const levels = [
  {
    n: 1,
    emoji: "💬",
    title: "Comunicación guiada",
    desc: "Ejercicios y conversaciones tipo terapia de pareja, pensados por expertos.",
    status: "done" as const,
    reward: "+80 XP",
    side: "left" as const,
  },
  {
    n: 2,
    emoji: "🎯",
    title: "Retos de conexión",
    desc: "Actividades semanales que fortalecen la relación — no solo la entretienen.",
    status: "current" as const,
    reward: "+120 XP",
    side: "right" as const,
  },
  {
    n: 3,
    emoji: "🎁",
    title: "Recompensas reales",
    desc: "Cumplan retos juntos y desbloqueen cenas y experiencias gratis.",
    status: "locked" as const,
    reward: "+150 XP",
    side: "left" as const,
  },
  {
    n: 4,
    emoji: "🎬",
    title: "Canje colaborativo",
    desc: "Reclamen el premio creando un video junto al negocio aliado.",
    status: "locked" as const,
    reward: "+200 XP",
    side: "right" as const,
  },
];

const statusStyle = {
  done: { ring: "ring-4 ring-gold/50", badge: "bg-burgundy text-pearl", label: "✓ Completado", labelClass: "text-burgundy" },
  current: { ring: "ring-4 ring-crimson/40", badge: "bg-crimson text-pearl", label: "▶ En curso", labelClass: "text-crimson" },
  locked: { ring: "ring-2 ring-burgundy/10", badge: "bg-burgundy/10 text-burgundy/40", label: "🔒 Por desbloquear", labelClass: "text-burgundy/35" },
};

export default function Ecosystem() {
  return (
    <section id="ecosistema" className="relative bg-pearl py-28 px-6 sm:px-10 overflow-hidden">
      {/* Confeti decorativo de fondo */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {["✦", "♥", "✺", "✦", "♥", "✺"].map((s, i) => (
          <motion.span
            key={i}
            className="absolute text-gold/20 text-2xl"
            style={{ left: `${10 + i * 16}%`, top: `${[8, 70, 30, 85, 15, 55][i]}%` }}
            animate={{ y: [0, -16, 0], rotate: [0, 12, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          >
            {s}
          </motion.span>
        ))}
      </div>

      <div className="relative max-w-3xl mx-auto">
        <Reveal>
          <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3 text-center">
            ✦ La app — el juego de crecer juntos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight mb-10 text-burgundy text-center">
            Cada conversación suma puntos.{" "}
            <span className="italic text-crimson">Cada reto, un nivel más.</span>
          </h2>
        </Reveal>

        {/* Tarjeta de progreso de la pareja — como un perfil de jugador */}
        <Reveal delay={0.1}>
          <div className="flex items-center gap-4 sm:gap-6 bg-burgundy text-pearl rounded-3xl px-6 sm:px-8 py-5 shadow-floating mb-16">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold to-blush flex items-center justify-center text-burgundy font-display text-xl shrink-0">
              VM
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 mb-1.5">
                <p className="font-display italic text-lg truncate">Valentina &amp; Mateo</p>
                <span className="text-[10px] sm:text-[11px] tracking-luxe uppercase text-gold font-medium shrink-0">
                  Nivel 2 · Equipo conectado
                </span>
              </div>
              <div className="h-2 w-full bg-pearl/15 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-gold to-crimson rounded-full"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "62%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
                />
              </div>
              <p className="text-[11px] text-pearl/60 mt-1.5">620 / 1000 puntos de conexión · 🔥 racha de 8 semanas</p>
            </div>
          </div>
        </Reveal>

        {/* Mapa de niveles — sendero serpenteante */}
        <div className="relative">
          {/* Línea del sendero (decorativa, discontinua) */}
          <div
            aria-hidden
            className="absolute left-1/2 top-6 bottom-24 w-0.5 -translate-x-1/2 hidden sm:block"
            style={{
              backgroundImage: "repeating-linear-gradient(to bottom, rgba(139,30,63,0.18) 0 10px, transparent 10px 22px)",
            }}
          />

          <div className="space-y-8 sm:space-y-12">
            {levels.map((lvl, i) => {
              const st = statusStyle[lvl.status];
              const alignRight = lvl.side === "right";
              return (
                <Reveal key={lvl.n} delay={i * 0.1}>
                  <div
                    className={`flex items-center gap-5 sm:gap-8 ${
                      alignRight ? "sm:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Nodo del nivel — insignia circular */}
                    <motion.div
                      whileHover={lvl.status !== "locked" ? { scale: 1.08, rotate: -4 } : {}}
                      className={`relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-3xl sm:text-4xl ${st.badge} ${st.ring} shadow-floating z-10`}
                    >
                      {lvl.status === "locked" ? "🔒" : lvl.emoji}
                      <span className="absolute -bottom-2 -right-1 text-[10px] font-display italic bg-gold text-burgundy rounded-full w-7 h-7 flex items-center justify-center shadow-sm">
                        {lvl.n}
                      </span>
                      {lvl.status === "current" && (
                        <motion.span
                          className="absolute inset-0 rounded-full ring-4 ring-crimson/40"
                          animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                        />
                      )}
                    </motion.div>

                    {/* Tarjeta del nivel */}
                    <motion.div
                      whileHover={lvl.status !== "locked" ? { y: -4 } : {}}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className={`flex-1 rounded-2xl border border-white/50 p-5 sm:p-6 shadow-soft transition-elevate ${
                        lvl.status === "locked" ? "bg-burgundy/[0.03] opacity-70" : "bg-champagne/40 hover:shadow-floating"
                      } ${alignRight ? "sm:text-right" : ""}`}
                    >
                      <div className={`flex items-center gap-2 mb-1.5 ${alignRight ? "sm:justify-end" : ""}`}>
                        <span className={`text-[11px] font-medium uppercase tracking-luxe ${st.labelClass}`}>
                          {st.label}
                        </span>
                        <span className="text-[11px] text-burgundy/40">·</span>
                        <span className="text-[11px] font-medium text-gold">{lvl.reward}</span>
                      </div>
                      <p className="font-display text-xl text-burgundy mb-1.5">{lvl.title}</p>
                      <p className="text-[13px] text-burgundy/60 leading-relaxed">{lvl.desc}</p>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Trofeo final */}
          <Reveal delay={levels.length * 0.1 + 0.1}>
            <div className="relative mt-12 flex flex-col items-center text-center z-10">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, -4, 4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-gold to-crimson flex items-center justify-center text-4xl shadow-glow-gold mb-4"
              >
                🏆
              </motion.div>
              <p className="font-display text-2xl italic text-burgundy mb-2">
                Recompensa final: una cita real, pagada por nosotros
              </p>
              <p className="text-[13px] text-burgundy/60 max-w-sm mb-7">
                Al completar los 4 niveles, desbloquean una experiencia premium
                con uno de nuestros negocios aliados — el juego se vive, no solo
                se juega.
              </p>
              <motion.a
                href="#"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex items-center gap-2 text-sm font-medium bg-burgundy text-pearl rounded-full px-8 py-4 shadow-floating hover:bg-crimson transition-colors transition-elevate"
              >
                📲 Empieza a jugar — mira la app en acción
              </motion.a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
