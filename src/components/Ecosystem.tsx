"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

/**
 * "La app" — el mapa de niveles, ahora con piel tecnológica: panel oscuro
 * tipo HUD, grilla de circuitos, líneas de escaneo, tipografía monoespaciada
 * para las lecturas de datos y bordes que brillan en dorado/crimson como
 * neón. La mecánica de juego se mantiene (niveles, XP, estados, trofeo)
 * pero ahora se siente como la interfaz de la app misma — un vistazo a la
 * "consola" donde la pareja sube de nivel.
 */

const levels = [
  {
    n: "01",
    emoji: "💬",
    title: "Comunicación guiada",
    desc: "Ejercicios y conversaciones tipo terapia de pareja, pensados por expertos.",
    status: "done" as const,
    reward: "+80 XP",
  },
  {
    n: "02",
    emoji: "🎯",
    title: "Retos de conexión",
    desc: "Actividades semanales que fortalecen la relación — no solo la entretienen.",
    status: "current" as const,
    reward: "+120 XP",
  },
  {
    n: "03",
    emoji: "🎁",
    title: "Recompensas reales",
    desc: "Cumplan retos juntos y desbloqueen cenas y experiencias gratis.",
    status: "locked" as const,
    reward: "+150 XP",
  },
  {
    n: "04",
    emoji: "🎬",
    title: "Canje colaborativo",
    desc: "Reclamen el premio creando un video junto al negocio aliado.",
    status: "locked" as const,
    reward: "+200 XP",
  },
];

const statusStyle = {
  done: {
    dot: "bg-gold shadow-[0_0_12px_2px_rgba(212,175,110,0.7)]",
    text: "text-gold",
    label: "COMPLETADO",
    border: "border-gold/40",
    glow: "shadow-[0_0_0_1px_rgba(212,175,110,0.25),0_0_30px_-8px_rgba(212,175,110,0.5)]",
  },
  current: {
    dot: "bg-crimson shadow-[0_0_14px_3px_rgba(214,77,92,0.8)]",
    text: "text-crimson",
    label: "EN CURSO",
    border: "border-crimson/50",
    glow: "shadow-[0_0_0_1px_rgba(214,77,92,0.35),0_0_40px_-6px_rgba(214,77,92,0.65)]",
  },
  locked: {
    dot: "bg-pearl/20",
    text: "text-pearl/35",
    label: "BLOQUEADO",
    border: "border-pearl/10",
    glow: "",
  },
};

export default function Ecosystem() {
  return (
    <section
      id="ecosistema"
      className="relative bg-[#2a0a18] py-28 px-6 sm:px-10 overflow-hidden text-pearl"
      style={{ fontFamily: "var(--font-body), 'Inter', sans-serif" }}
    >
      {/* Grilla de circuitos — textura técnica de fondo */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,231,206,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(245,231,206,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      {/* Resplandores ambientales */}
      <motion.div
        className="absolute -top-32 -left-20 w-[28rem] h-[28rem] rounded-full bg-crimson/20 blur-[120px] pointer-events-none"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 -right-16 w-[24rem] h-[24rem] rounded-full bg-gold/15 blur-[120px] pointer-events-none"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      {/* Línea de escaneo */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(212,175,110,0.06), transparent)" }}
        animate={{ y: ["-10%", "110%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative max-w-3xl mx-auto">
        <Reveal>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-crimson shadow-[0_0_8px_2px_rgba(214,77,92,0.8)] animate-pulse" />
            <p
              className="text-[11px] tracking-[0.3em] uppercase text-pearl/50 font-medium"
              style={{ fontFamily: "var(--font-poster), monospace" }}
            >
              SISTEMA · LA APP // EN LÍNEA
            </p>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl leading-tight mb-10 text-pearl text-center">
            Cada conversación suma puntos.{" "}
            <span className="italic text-blush">Cada reto, un nivel más.</span>
          </h2>
        </Reveal>

        {/* Panel de estado del jugador — HUD */}
        <Reveal delay={0.1}>
          <div className="relative rounded-2xl border border-pearl/15 bg-pearl/[0.04] backdrop-blur-sm px-6 sm:px-8 py-6 mb-16 overflow-hidden">
            {/* Esquinas tipo HUD */}
            {["top-2 left-2 border-t border-l", "top-2 right-2 border-t border-r", "bottom-2 left-2 border-b border-l", "bottom-2 right-2 border-b border-r"].map((pos) => (
              <span key={pos} className={`absolute ${pos} w-3 h-3 border-gold/50`} />
            ))}

            <div className="flex items-center gap-4 sm:gap-6">
              <div className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-gold to-crimson flex items-center justify-center text-[#2a0a18] font-display font-bold text-lg shrink-0 shadow-[0_0_24px_-4px_rgba(212,175,110,0.7)]">
                VM
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-2 mb-2">
                  <p className="font-display italic text-lg text-pearl truncate">Valentina &amp; Mateo</p>
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase text-gold shrink-0"
                    style={{ fontFamily: "var(--font-poster), monospace" }}
                  >
                    NIVEL_02 · EQUIPO CONECTADO
                  </span>
                </div>
                <div className="h-1.5 w-full bg-pearl/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-gold via-crimson to-gold rounded-full"
                    style={{ backgroundSize: "200% 100%" }}
                    initial={{ width: "0%" }}
                    whileInView={{ width: "62%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
                  />
                </div>
                <p
                  className="text-[11px] text-pearl/45 mt-2 tracking-wide"
                  style={{ fontFamily: "var(--font-poster), monospace" }}
                >
                  XP 620 / 1000 · RACHA 8 SEM · SYNC ✓
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mapa de niveles — lista de "procesos" estilo consola */}
        <div className="relative">
          {/* Línea vertical conductora, como un bus de datos */}
          <div
            aria-hidden
            className="absolute left-7 sm:left-9 top-2 bottom-28 w-px bg-gradient-to-b from-gold/40 via-pearl/10 to-transparent hidden sm:block"
          />

          <div className="space-y-5">
            {levels.map((lvl, i) => {
              const st = statusStyle[lvl.status];
              return (
                <Reveal key={lvl.n} delay={i * 0.1}>
                  <motion.div
                    whileHover={lvl.status !== "locked" ? { x: 6 } : {}}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className={`relative flex items-start gap-4 sm:gap-6 rounded-2xl border ${st.border} ${
                      lvl.status === "locked" ? "bg-pearl/[0.02]" : "bg-pearl/[0.05]"
                    } ${st.glow} backdrop-blur-sm px-5 sm:px-7 py-5 transition-elevate`}
                  >
                    {/* Indicador de estado + número de nivel */}
                    <div className="relative shrink-0 flex flex-col items-center gap-2 pt-1">
                      <span className={`w-2.5 h-2.5 rounded-full ${st.dot} ${lvl.status === "current" ? "" : ""}`} />
                      <span
                        className="text-2xl sm:text-3xl leading-none"
                        style={{ filter: lvl.status === "locked" ? "grayscale(1) opacity(0.35)" : "none" }}
                      >
                        {lvl.status === "locked" ? "🔒" : lvl.emoji}
                      </span>
                      <span
                        className="text-[10px] text-pearl/30 tracking-widest"
                        style={{ fontFamily: "var(--font-poster), monospace" }}
                      >
                        LV.{lvl.n}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
                        <span
                          className={`text-[10px] tracking-[0.2em] uppercase font-medium ${st.text}`}
                          style={{ fontFamily: "var(--font-poster), monospace" }}
                        >
                          [ {st.label} ]
                        </span>
                        <span
                          className="text-[10px] tracking-[0.2em] uppercase text-gold/70"
                          style={{ fontFamily: "var(--font-poster), monospace" }}
                        >
                          REC: {lvl.reward}
                        </span>
                      </div>
                      <p className="font-display text-xl text-pearl mb-1.5">{lvl.title}</p>
                      <p className="text-[13px] text-pearl/50 leading-relaxed max-w-md">{lvl.desc}</p>
                    </div>

                    {lvl.status === "current" && (
                      <motion.span
                        className="absolute inset-0 rounded-2xl ring-1 ring-crimson/50 pointer-events-none"
                        animate={{ opacity: [0.3, 0.9, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      />
                    )}
                  </motion.div>
                </Reveal>
              );
            })}
          </div>

          {/* Recompensa final — "boss reward" */}
          <Reveal delay={levels.length * 0.1 + 0.1}>
            <div className="relative mt-12 rounded-2xl border border-gold/30 bg-gradient-to-b from-gold/10 to-transparent backdrop-blur-sm px-6 sm:px-10 py-10 flex flex-col items-center text-center overflow-hidden">
              <span
                className="text-[10px] tracking-[0.3em] uppercase text-gold/70 mb-4"
                style={{ fontFamily: "var(--font-poster), monospace" }}
              >
                RECOMPENSA_FINAL · DESBLOQUEO AL 100%
              </span>
              <motion.div
                animate={{ y: [0, -10, 0], filter: ["brightness(1)", "brightness(1.3)", "brightness(1)"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold to-crimson flex items-center justify-center text-4xl mb-5 shadow-[0_0_50px_-6px_rgba(212,175,110,0.8)]"
              >
                🏆
              </motion.div>
              <p className="font-display text-2xl italic text-pearl mb-2 max-w-sm">
                Una cita real, pagada por nosotros
              </p>
              <p className="text-[13px] text-pearl/50 max-w-sm mb-7 leading-relaxed">
                Al completar los 4 niveles, desbloquean una experiencia premium
                con uno de nuestros negocios aliados — el sistema lo confirma,
                ustedes lo viven.
              </p>
              <motion.a
                href="#"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex items-center gap-2 text-sm font-medium bg-pearl text-[#2a0a18] rounded-full px-8 py-4 shadow-[0_0_30px_-6px_rgba(245,231,206,0.5)] hover:bg-blush transition-colors transition-elevate"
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
