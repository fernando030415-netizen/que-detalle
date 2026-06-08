"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

/**
 * "La app" — una sola pantalla, al estilo de una página de producto de
 * Apple: mucho aire, una idea por vez, una pieza visual protagonista
 * (la tarjeta de progreso de la app, flotando) y casi nada de texto.
 * Nada de HUD, nada de juegos explícitos — solo la sensación de algo
 * cuidado, simple y un poco mágico.
 */

export default function Ecosystem() {
  return (
    <section
      id="ecosistema"
      className="relative min-h-screen flex items-center bg-champagne overflow-hidden py-24 sm:py-0"
    >
      {/* Resplandor suave detrás de la tarjeta */}
      <motion.div
        aria-hidden
        className="absolute top-1/2 left-1/2 w-[34rem] h-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/50 blur-[140px] pointer-events-none"
        animate={{ opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-16 lg:gap-8 items-center w-full">
        {/* Columna de texto — mínima, directa */}
        <Reveal>
          <div className="max-w-md">
            <p
              className="text-[12px] tracking-[0.35em] uppercase text-crimson font-bold mb-6"
              style={{ fontFamily: "var(--font-poster), 'Anton', sans-serif" }}
            >
              La app
            </p>
            <h2 className="leading-[0.92] mb-7">
              <span
                className="block text-burgundy font-black uppercase"
                style={{
                  fontFamily: "var(--font-poster), 'Anton', sans-serif",
                  fontSize: "clamp(46px, 7vw, 84px)",
                  letterSpacing: "-0.01em",
                }}
              >
                Quererse
              </span>
              <span
                className="block font-display italic text-crimson"
                style={{ fontSize: "clamp(30px, 4.4vw, 52px)" }}
              >
                un poco mejor
              </span>
              <span
                className="block text-burgundy font-black uppercase"
                style={{
                  fontFamily: "var(--font-poster), 'Anton', sans-serif",
                  fontSize: "clamp(46px, 7vw, 84px)",
                  letterSpacing: "-0.01em",
                }}
              >
                cada día.
              </span>
            </h2>
            <p className="text-[16px] sm:text-[17px] font-semibold text-burgundy/85 leading-relaxed mb-9 max-w-sm">
              Retos, conversaciones y recompensas reales que convierten los
              días comunes en pequeños momentos para recordar — todo desde
              el teléfono, juntos.
            </p>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide bg-burgundy text-pearl rounded-full px-8 py-4 shadow-floating hover:bg-crimson transition-colors transition-elevate"
            >
              Descubre la app
            </motion.a>
          </div>
        </Reveal>

        {/* Pieza visual protagonista — tarjeta flotante de progreso */}
        <Reveal delay={0.15}>
          <div className="relative mx-auto w-full max-w-[340px]">
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-[2rem] bg-pearl shadow-[0_40px_100px_-20px_rgba(124,28,56,0.35)] px-7 py-8 border border-white/60"
            >
              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold to-crimson flex items-center justify-center text-pearl font-display text-sm shrink-0">
                  VM
                </div>
                <div className="min-w-0">
                  <p className="font-display italic font-bold text-lg text-burgundy truncate">
                    Valentina &amp; Mateo
                  </p>
                  <p
                    className="text-[11px] text-burgundy/60 font-bold uppercase tracking-[0.18em]"
                    style={{ fontFamily: "var(--font-poster), monospace" }}
                  >
                    8 semanas conectados
                  </p>
                </div>
              </div>

              <div className="mb-7">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[11px] tracking-[0.25em] uppercase text-burgundy/55 font-bold"
                    style={{ fontFamily: "var(--font-poster), monospace" }}
                  >
                    Progreso
                  </span>
                  <span
                    className="text-[15px] text-crimson font-black"
                    style={{ fontFamily: "var(--font-poster), monospace" }}
                  >
                    62%
                  </span>
                </div>
                <div className="h-2 w-full bg-burgundy/8 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-gold to-crimson rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "62%" }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { emoji: "💬", label: "Reto de la semana", sub: "Cuéntense algo que nunca se han dicho" },
                  { emoji: "🎁", label: "Próxima recompensa", sub: "Cena para dos — a 380 puntos" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center gap-3 rounded-2xl bg-burgundy/[0.035] px-4 py-3"
                  >
                    <span className="text-xl shrink-0">{row.emoji}</span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-burgundy">{row.label}</p>
                      <p className="text-[12px] text-burgundy/55 font-medium truncate">{row.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Insignia flotante — el pequeño detalle "mágico" */}
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -top-6 right-2 sm:-right-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-gold to-crimson shadow-[0_20px_50px_-12px_rgba(212,175,110,0.6)] flex items-center justify-center text-3xl"
            >
              🏆
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
