"use client";

import { motion } from "framer-motion";
import { ChevronRight, Heart, Flame, Sparkles, Trophy, MessageCircle, Gift, Zap, Star } from "lucide-react";

/**
 * "La app" — sección hero al estilo de un producto landing moderno:
 * un gran lienzo con video de fondo, texto editorial, una barra de
 * navegación flotante "pill" y, debajo, un carrusel infinito con las
 * piezas que viven dentro de la experiencia (modos, retos, recompensas).
 */

const badges = [
  { label: "Modo Tierno", icon: Heart, from: "#f8c8dc", to: "#d72638" },
  { label: "Modo Picante", icon: Flame, from: "#d72638", to: "#8b1e3f" },
  { label: "Fuera de lo común", icon: Sparkles, from: "#d4af37", to: "#8b1e3f" },
  { label: "Retos diarios", icon: Trophy, from: "#d4af37", to: "#f8c8dc" },
  { label: "Conversaciones", icon: MessageCircle, from: "#8b1e3f", to: "#f4e1c6" },
  { label: "Recompensas", icon: Gift, from: "#d72638", to: "#d4af37" },
  { label: "Racha diaria", icon: Zap, from: "#f4e1c6", to: "#d72638" },
  { label: "Niveles y XP", icon: Star, from: "#8b1e3f", to: "#d4af37" },
];

const loop = [...badges, ...badges];

export default function Ecosystem() {
  return (
    <section id="ecosistema" className="relative bg-champagne py-24 px-4 sm:px-6">
      {/* Lienzo principal — video de fondo + contenido editorial */}
      <div className="relative w-full max-w-[1400px] mx-auto rounded-[48px] bg-white border border-burgundy/[0.06] shadow-[0_40px_100px_-20px_rgba(139,30,63,0.12)] overflow-hidden h-[600px] flex flex-col">
        {/* Capa de video, como textura ambiental */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover scale-105 transition-transform duration-1000"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260505_101331_74f9b798-3f00-4e86-8a01-377aa16ffeaa.mp4"
          />
          {/* Velo cálido para que el texto respire sobre el video */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-white/10" />
        </div>

        {/* Contenido — encabezado editorial */}
        <div className="relative z-20 flex-1 px-8 md:px-16 pt-12 md:pt-16 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-[12px] tracking-[0.4em] uppercase text-crimson font-bold mb-5">
              La app
            </p>
            <h2
              className="font-display font-medium leading-[1.05] tracking-tight mb-6"
              style={{ fontSize: "clamp(42px, 5.4vw, 56px)", color: "#6e1733" }}
            >
              El comienzo de
              <br />
              una nueva forma de amar
            </h2>
            <p className="font-body text-[14px] md:text-[15px] text-burgundy/55 max-w-md leading-relaxed mb-8">
              Diseñamos retos, conversaciones y recompensas reales que
              construyen, día a día, los cimientos de una relación más
              cercana — pensada para parejas, constructores de momentos
              y comunidades que creen en el detalle.
            </p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.15em] bg-[#6e1733] text-pearl rounded-full px-7 py-3.5 shadow-floating hover:bg-crimson transition-colors"
            >
              Contáctanos
            </motion.button>
          </motion.div>
        </div>

        {/* Barra de navegación flotante */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30">
          <motion.nav
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            className="flex items-center bg-white/90 backdrop-blur-2xl px-1.5 py-1.5 rounded-full shadow-[0_12px_40px_rgba(139,30,63,0.12)] border border-burgundy/[0.06] max-w-[92vw] overflow-hidden"
          >
            <span className="shrink-0 w-9 h-9 rounded-full bg-white border border-champagne shadow-sm flex items-center justify-center text-gold text-base mr-1">
              ✦
            </span>
            <button className="shrink-0 px-2.5 sm:px-4 py-2 text-[11px] sm:text-[12px] font-semibold text-burgundy/45 hover:text-burgundy transition-colors whitespace-nowrap">
              Retos
            </button>
            <button className="shrink-0 px-2.5 sm:px-4 py-2 text-[11px] sm:text-[12px] font-semibold text-burgundy/45 hover:text-burgundy transition-colors whitespace-nowrap">
              Mazos
            </button>
            <button className="shrink-0 ml-1 inline-flex items-center gap-1 bg-white px-3.5 sm:px-5 py-2 rounded-full text-[11px] sm:text-[12px] font-semibold text-burgundy border border-burgundy/[0.08] shadow-sm hover:border-burgundy/20 transition-all whitespace-nowrap">
              Habla con nosotros
              <ChevronRight size={14} strokeWidth={2.5} className="shrink-0" />
            </button>
          </motion.nav>
        </div>
      </div>

      {/* Carrusel infinito — las piezas que viven dentro de la experiencia */}
      <div className="mt-10 max-w-[1400px] mx-auto">
        <div
          className="marquee-pause relative overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="marquee-track flex items-center gap-4 w-max">
            {loop.map((badge, i) => {
              const Icon = badge.icon;
              return (
                <div
                  key={i}
                  className="group relative h-24 w-40 shrink-0 flex flex-col items-center justify-center gap-1.5 rounded-full bg-white border border-burgundy/[0.08] shadow-sm hover:border-burgundy/20 transition-all overflow-hidden"
                >
                  <div
                    className="absolute inset-0 opacity-0 scale-150 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out"
                    style={{
                      background: `linear-gradient(135deg, ${badge.from}, ${badge.to})`,
                    }}
                  />
                  <Icon
                    size={20}
                    strokeWidth={1.75}
                    className="relative text-burgundy/70 group-hover:text-pearl transition-colors duration-300"
                  />
                  <span className="relative text-[11px] font-semibold text-burgundy/60 group-hover:text-pearl transition-colors duration-300 whitespace-nowrap">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
