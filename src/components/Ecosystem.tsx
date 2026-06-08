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
            <p className="text-[12px] tracking-[0.4em] uppercase text-crimson font-bold mb-7">
              La app
            </p>
            <h2
              className="font-display leading-[1.05] mb-8 text-burgundy"
              style={{ fontSize: "clamp(38px, 5.4vw, 60px)" }}
            >
              Una forma más{" "}
              <span className="italic font-black text-crimson">linda</span>
              <br />
              de quererse.
            </h2>
            <p className="text-[16px] sm:text-[17px] font-medium text-burgundy/80 leading-relaxed mb-9 max-w-sm">
              Retos, conversaciones y recompensas reales que convierten los
              días comunes en pequeños momentos para recordar — todo desde
              el teléfono, juntos.
            </p>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] bg-burgundy text-pearl rounded-full px-8 py-4 shadow-floating hover:bg-crimson transition-colors transition-elevate"
            >
              Descubre la app
            </motion.a>
          </div>
        </Reveal>

        {/* Pieza visual protagonista — un teléfono con la app "viva" adentro */}
        <Reveal delay={0.15}>
          <div className="relative mx-auto w-full max-w-[300px]">
            {/* Marco de teléfono */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative rounded-[2.6rem] bg-burgundy shadow-[0_50px_110px_-24px_rgba(124,28,56,0.45)] p-[10px] border border-white/10"
            >
              {/* Notch */}
              <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-24 h-5 bg-burgundy rounded-b-2xl z-20" />

              <div
                className="relative overflow-hidden flex flex-col"
                style={{ aspectRatio: "9 / 19", background: "radial-gradient(120% 90% at 50% 0%, #3a1428 0%, #200a16 60%, #170711 100%)" }}
              >
                {/* Trazos sutiles de fondo, como el plano de referencia */}
                <div aria-hidden className="absolute inset-0 opacity-[0.07] pointer-events-none">
                  <div className="absolute -top-6 -right-10 w-40 h-40 rounded-full border border-pearl" />
                  <div className="absolute top-24 -left-14 w-28 h-28 rounded-full border border-pearl" />
                </div>

                {/* Barra superior — puntitos de menú + ajustes, como la referencia */}
                <div className="relative flex items-center justify-between px-5 pt-5 pb-1">
                  <span className="grid grid-cols-2 gap-[3px]">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <span key={i} className="w-[3px] h-[3px] rounded-full bg-pearl/40" />
                    ))}
                  </span>
                  <span className="text-[13px] text-pearl/40">⚙</span>
                </div>

                {/* Encabezado — pareja + mascota "Dr. Oso" */}
                <div className="relative flex items-center gap-2 px-5 pt-2 pb-4">
                  <span className="text-[11px] text-pearl/50 font-medium">Modo</span>
                  <span className="text-[12px] text-pearl font-bold">Sensual</span>
                  <motion.span
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-crimson"
                  />
                  <span className="text-[9px] text-pearl/35 font-bold uppercase tracking-[0.15em]">
                    Nv. 2 · 620 XP
                  </span>
                </div>

                {/* Tarjetas de personajes — "Dr. Oso" como mascota guía, al estilo de la referencia */}
                <div className="relative px-5 mb-5 flex items-end gap-3" style={{ height: "108px" }}>
                  <motion.div
                    initial={{ opacity: 0, y: 10, rotate: -8 }}
                    whileInView={{ opacity: 1, y: 0, rotate: -6 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15, duration: 0.55, ease: "easeOut" }}
                    className="relative flex-1 h-full rounded-[1.3rem] bg-gradient-to-br from-[#3aa6a0] to-[#1f6e6a] flex flex-col justify-between px-3.5 py-3 shadow-[0_16px_34px_-12px_rgba(58,166,160,0.5)]"
                  >
                    <span className="text-2xl leading-none">🐻‍⚕️</span>
                    <span className="text-[10px] font-display italic text-pearl/90">Dr. Oso</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 14, rotate: 6 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 4 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.32, duration: 0.55, ease: "easeOut" }}
                    className="relative flex-1 h-[88%] rounded-[1.3rem] bg-gradient-to-br from-gold to-crimson flex flex-col justify-between px-3.5 py-3 shadow-[0_16px_34px_-12px_rgba(212,175,110,0.5)]"
                  >
                    <span className="text-2xl leading-none">🐰</span>
                    <span className="text-[10px] font-display italic text-pearl/90">Valentina</span>
                  </motion.div>
                </div>

                {/* Mazos del juego — chips, ahora sobre fondo oscuro */}
                <div className="relative flex items-center gap-1.5 px-5 mb-3 overflow-hidden">
                  {[
                    { label: "Tierno", active: false },
                    { label: "🌶️ Picante", active: true },
                    { label: "Fuera de lo común", active: false },
                  ].map((deck) => (
                    <span
                      key={deck.label}
                      className={`shrink-0 text-[8.5px] font-bold uppercase tracking-[0.1em] rounded-full px-3 py-1.5 whitespace-nowrap ${
                        deck.active
                          ? "bg-gradient-to-r from-gold to-crimson text-pearl"
                          : "bg-pearl/[0.06] text-pearl/40"
                      }`}
                    >
                      {deck.label}
                    </span>
                  ))}
                </div>

                {/* Carta de reto flotante, lanzada por el Dr. Oso */}
                <div className="relative px-5 mb-4" style={{ height: "118px" }}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.45, duration: 0.55, ease: "easeOut" }}
                    className="absolute inset-x-5 top-0 h-full rounded-[1.4rem] bg-gradient-to-br from-[#a8284a] to-[#5c1530] px-5 py-4 flex flex-col justify-between shadow-[0_18px_40px_-12px_rgba(168,40,74,0.6)] border border-pearl/[0.06]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-pearl/55">
                        El Dr. Oso receta...
                      </span>
                      <span className="text-base">🌶️</span>
                    </div>
                    <p className="font-display italic text-[13.5px] text-pearl leading-snug">
                      Susúrrale al oído algo que quieras hacer con ella esta noche.
                    </p>
                    <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-pearl/45">
                      Toca para revelar la acción →
                    </span>
                  </motion.div>
                </div>

                {/* Botón de acción — pill grande, al estilo "GO NOW / START" de la referencia */}
                <div className="relative px-5 mt-auto mb-6">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    animate={{ boxShadow: ["0 14px 30px -10px rgba(214,38,56,0.45)", "0 14px 34px -6px rgba(214,38,56,0.7)", "0 14px 30px -10px rgba(214,38,56,0.45)"] }}
                    transition={{ boxShadow: { duration: 2.2, repeat: Infinity } }}
                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-crimson to-[#ff6b81] text-pearl text-[12px] font-black uppercase tracking-[0.16em] py-3.5"
                  >
                    Empezar reto
                  </motion.div>
                  <p className="text-center text-[8px] text-pearl/30 font-bold uppercase tracking-[0.2em] mt-3">
                    Racha de hoy · 🔥 4 retos · +90 XP
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Insignia flotante — el pequeño detalle "mágico" */}
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, 4, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -top-5 right-0 sm:-right-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-crimson shadow-[0_20px_50px_-12px_rgba(212,175,110,0.6)] flex items-center justify-center text-2xl z-30"
            >
              🏆
            </motion.div>

            {/* Burbuja de notificación flotante */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-[66%] left-1 sm:-left-16 rounded-2xl bg-pearl shadow-[0_24px_60px_-16px_rgba(124,28,56,0.4)] border border-white/60 px-3.5 py-2.5 flex items-center gap-2 z-30 max-w-[150px] sm:max-w-[160px]"
            >
              <span className="text-base">🎲</span>
              <span className="text-[10px] font-bold text-burgundy leading-snug">Nuevo mazo desbloqueado: "Fuera de lo común"</span>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
