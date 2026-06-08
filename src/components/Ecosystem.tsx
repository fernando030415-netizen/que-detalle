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

              <div className="relative rounded-[2.1rem] bg-pearl overflow-hidden" style={{ aspectRatio: "9 / 19" }}>
                {/* Barra de estado */}
                <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[10px] font-bold text-burgundy/70">
                  <span>9:41</span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-2 rounded-[2px] border border-burgundy/40" />
                  </span>
                </div>

                {/* Encabezado de la app */}
                <div className="flex items-center gap-2.5 px-5 pt-2 pb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-crimson flex items-center justify-center text-pearl font-display text-[11px] shrink-0">
                    VM
                  </div>
                  <div className="min-w-0">
                    <p className="font-display italic font-bold text-[13px] text-burgundy truncate leading-tight">
                      Valentina &amp; Mateo
                    </p>
                    <p className="text-[9px] text-burgundy/50 font-bold uppercase tracking-[0.15em]">
                      Nivel 2 · 620 XP
                    </p>
                  </div>
                  <motion.span
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="ml-auto w-2 h-2 rounded-full bg-crimson shrink-0"
                  />
                </div>

                {/* Selector de mazos — el juego tiene "modos" según lo que busca la pareja */}
                <div className="flex items-center gap-1.5 px-4 mb-3 overflow-hidden">
                  {[
                    { label: "Profundo", active: false },
                    { label: "🌶️ Picante", active: true },
                    { label: "Fuera de lo común", active: false },
                  ].map((deck) => (
                    <span
                      key={deck.label}
                      className={`shrink-0 text-[9px] font-bold uppercase tracking-[0.1em] rounded-full px-3 py-1.5 whitespace-nowrap ${
                        deck.active
                          ? "bg-burgundy text-pearl"
                          : "bg-burgundy/[0.06] text-burgundy/45"
                      }`}
                    >
                      {deck.label}
                    </span>
                  ))}
                </div>

                {/* Carta de reto — el corazón interactivo, estilo juego de cartas */}
                <div className="relative px-5 mb-4" style={{ height: "150px" }}>
                  {/* Cartas apiladas detrás — efecto de mazo */}
                  <div className="absolute inset-x-7 top-2.5 h-full rounded-[1.4rem] bg-burgundy/[0.07] rotate-[5deg]" />
                  <div className="absolute inset-x-6 top-1.5 h-full rounded-[1.4rem] bg-burgundy/[0.1] -rotate-[3deg]" />
                  <motion.div
                    initial={{ opacity: 0, y: 14, rotate: -2 }}
                    whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                    className="absolute inset-x-5 top-0 h-full rounded-[1.4rem] bg-gradient-to-br from-crimson to-[#a8284a] px-5 py-4 flex flex-col justify-between shadow-[0_18px_40px_-12px_rgba(214,38,56,0.55)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-pearl/70">
                        Reto · Nivel atrevido
                      </span>
                      <span className="text-base">🌶️</span>
                    </div>
                    <p className="font-display italic text-[14px] text-pearl leading-snug">
                      Susúrrale al oído algo que quieras hacer con ella esta noche.
                    </p>
                    <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-pearl/55">
                      Toca para revelar la acción →
                    </span>
                  </motion.div>
                </div>

                {/* Botones de juego — pasar / aceptar el reto */}
                <div className="px-5 mb-4 flex items-center gap-2.5">
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl border border-burgundy/15 text-burgundy/55 text-[10px] font-bold uppercase tracking-[0.1em] py-3"
                  >
                    ✕ Pasar
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    animate={{ boxShadow: ["0 12px 28px -10px rgba(214,38,56,0.4)", "0 12px 28px -6px rgba(214,38,56,0.65)", "0 12px 28px -10px rgba(214,38,56,0.4)"] }}
                    transition={{ boxShadow: { duration: 2.2, repeat: Infinity } }}
                    className="flex-[1.4] flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-br from-crimson to-burgundy text-pearl text-[10px] font-bold uppercase tracking-[0.1em] py-3"
                  >
                    ✓ Acepto el reto
                  </motion.div>
                </div>

                {/* Racha + XP de la partida */}
                <div className="px-5 mb-4 flex items-center justify-between">
                  <span className="text-[9px] tracking-[0.2em] uppercase text-burgundy/45 font-bold">
                    Racha de hoy
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-crimson font-black">
                    🔥 4 retos · +90 XP
                  </span>
                </div>

                {/* Barra de navegación inferior */}
                <div className="flex items-center justify-around border-t border-burgundy/[0.06] px-4 py-3 mt-auto">
                  {["🎲", "💬", "🏆", "👤"].map((icon, i) => (
                    <span
                      key={icon}
                      className={`text-[15px] transition-opacity ${i === 0 ? "opacity-100" : "opacity-30"}`}
                    >
                      {icon}
                    </span>
                  ))}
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
              className="absolute bottom-10 -left-6 sm:-left-12 rounded-2xl bg-pearl shadow-[0_24px_60px_-16px_rgba(124,28,56,0.4)] border border-white/60 px-3.5 py-2.5 flex items-center gap-2 z-30"
            >
              <span className="text-base">🎲</span>
              <span className="text-[10px] font-bold text-burgundy whitespace-nowrap">Nuevo mazo desbloqueado: "Fuera de lo común"</span>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
