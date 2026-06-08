"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

/**
 * "La app" — rediseñada como una galería horizontal de escenas, cada una
 * con su propio tinte de la paleta y un fragmento de interfaz en miniatura
 * que ilustra ese pilar en acción. En vez de un solo mockup estático junto
 * a una lista de tarjetas, cada pilar ahora vive su propio momento — se
 * desliza, se revela y respira con su propio color, eco directo del
 * lenguaje del escaparate 3D del catálogo.
 */

const scenes = [
  {
    emoji: "💬",
    title: "Comunicación guiada",
    desc: "Ejercicios y conversaciones tipo terapia de pareja, pensados por expertos para hablar de lo que de verdad importa.",
    tint: "from-blush/60 to-blush/20",
    chip: "bg-burgundy text-pearl",
    mock: (
      <div className="space-y-2">
        <div className="self-start max-w-[80%] bg-pearl/80 rounded-2xl rounded-bl-sm px-3 py-2 text-[11px] text-burgundy/80 shadow-sm">
          ¿Qué fue lo que más te gustó de hoy?
        </div>
        <div className="self-end ml-auto max-w-[80%] bg-burgundy text-pearl rounded-2xl rounded-br-sm px-3 py-2 text-[11px] shadow-sm">
          Que cocinamos juntos sin pelear 😄
        </div>
        <div className="h-1.5 w-2/3 rounded-full bg-burgundy/15 overflow-hidden">
          <motion.div
            className="h-full bg-burgundy/50 rounded-full"
            initial={{ width: "0%" }}
            whileInView={{ width: "70%" }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>
    ),
  },
  {
    emoji: "🎯",
    title: "Retos de conexión",
    desc: "Actividades semanales que fortalecen la relación — no solo la entretienen.",
    tint: "from-champagne/70 to-champagne/20",
    chip: "bg-crimson text-pearl",
    mock: (
      <div className="space-y-2.5">
        <p className="text-[10px] tracking-luxe uppercase text-crimson font-medium">
          Reto de la semana
        </p>
        <p className="text-[12px] text-burgundy leading-snug font-medium">
          "Cuéntense algo que nunca se han dicho 💬"
        </p>
        <div className="h-1.5 w-full bg-pearl rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-crimson rounded-full"
            initial={{ width: "0%" }}
            whileInView={{ width: "65%" }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1.1, ease: "easeOut" }}
          />
        </div>
        <p className="text-[10px] text-burgundy/50">4 de 6 días completados</p>
      </div>
    ),
  },
  {
    emoji: "🎁",
    title: "Recompensas reales",
    desc: "Cumplan retos juntos y desbloqueen cenas y experiencias gratis con negocios aliados.",
    tint: "from-gold/30 to-gold/5",
    chip: "bg-gold text-burgundy",
    mock: (
      <div className="space-y-2">
        <div className="flex items-center gap-2 bg-pearl/80 rounded-xl px-3 py-2.5 shadow-sm">
          <span className="text-base">🍽️</span>
          <p className="text-[11px] text-burgundy leading-tight">
            Cena gratis · <span className="font-medium">Restaurante Solera</span>
          </p>
        </div>
        <div className="flex items-center gap-2 bg-pearl/50 rounded-xl px-3 py-2.5 shadow-sm">
          <span className="text-base">☕</span>
          <p className="text-[11px] text-burgundy/60 leading-tight">
            Café para dos · <span className="font-medium">Bloqueado</span>
          </p>
        </div>
        <p className="text-[10px] text-burgundy/50 pl-1">+120 puntos de conexión ✨</p>
      </div>
    ),
  },
  {
    emoji: "🎬",
    title: "Canje colaborativo",
    desc: "Reclamen el premio creando un video junto al negocio — la pareja vive la experiencia, la marca gana promoción real.",
    tint: "from-crimson/15 to-crimson/0",
    chip: "bg-burgundy text-pearl",
    mock: (
      <div className="space-y-2.5">
        <div className="aspect-video w-full rounded-xl bg-burgundy/85 flex items-center justify-center text-pearl text-xl shadow-sm">
          ▶
        </div>
        <p className="text-[11px] text-burgundy leading-snug">
          Graben un video juntos en el lugar para activar el premio
        </p>
        <p className="text-[10px] text-burgundy/50">¡Cita gratis desbloqueada! 🎉</p>
      </div>
    ),
  },
];

export default function Ecosystem() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: railRef });
  const lineWidth = useTransform(scrollXProgress, [0, 1], ["6%", "100%"]);

  return (
    <section id="ecosistema" className="bg-pearl py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <Reveal>
          <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3">
            ✦ La app — más que un catálogo
          </p>
          <h2 className="font-display text-4xl sm:text-6xl leading-[1.05] mb-6 text-burgundy max-w-3xl">
            No es una app para conseguir pareja.{" "}
            <span className="italic text-crimson">
              Es un espacio para mejorar la que ya tienes.
            </span>
          </h2>
          <p className="text-burgundy/70 leading-relaxed max-w-xl mb-4">
            Cuatro momentos, una sola idea: convertir lo cotidiano en hábito y
            lo cumplido en experiencias reales. Desliza para recorrerlos.
          </p>
        </Reveal>

        {/* Indicador de progreso del recorrido horizontal */}
        <div className="h-px w-full bg-burgundy/10 rounded-full overflow-hidden mb-2 hidden sm:block">
          <motion.div className="h-full bg-crimson" style={{ width: lineWidth }} />
        </div>
      </div>

      {/* Galería horizontal de escenas — cada pilar vive su propio "momento" */}
      <div
        ref={railRef}
        className="mt-8 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-6 px-6 sm:px-10 scrollbar-none"
        style={{ scrollbarWidth: "none" }}
      >
        {scenes.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08} className="snap-center shrink-0">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className={`relative w-[78vw] sm:w-[340px] rounded-[2rem] border border-white/50 shadow-soft hover:shadow-floating transition-elevate overflow-hidden bg-gradient-to-b ${s.tint}`}
            >
              <div className="p-7 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl text-xl ${s.chip} shadow-sm`}
                  >
                    {s.emoji}
                  </span>
                  <span className="text-[11px] tracking-luxe uppercase text-burgundy/40 font-medium">
                    0{i + 1} / 04
                  </span>
                </div>

                <p className="font-display text-2xl text-burgundy mb-2.5">{s.title}</p>
                <p className="text-[13px] text-burgundy/65 leading-relaxed mb-6 min-h-[72px]">
                  {s.desc}
                </p>

                {/* Fragmento de interfaz — la app "asomándose" dentro de la tarjeta */}
                <div className="rounded-2xl bg-pearl/60 backdrop-blur-sm border border-white/60 p-4 shadow-inner">
                  {s.mock}
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}

        {/* Tarjeta final — invitación a probar la app */}
        <Reveal delay={scenes.length * 0.08} className="snap-center shrink-0">
          <motion.a
            href="#"
            whileHover={{ y: -6, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 22 }}
            className="group relative w-[78vw] sm:w-[340px] h-full min-h-[420px] rounded-[2rem] bg-burgundy text-pearl shadow-soft hover:shadow-floating transition-elevate overflow-hidden flex flex-col items-start justify-between p-8"
          >
            <motion.div
              className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-crimson/30 blur-3xl"
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative text-3xl">📲</span>
            <div className="relative">
              <p className="font-display text-2xl italic mb-3 leading-snug">
                ¿Lista para empezar a crecer juntos?
              </p>
              <p className="text-sm text-pearl/70 mb-6 leading-relaxed">
                Cada Qué Detalle viene con acceso a la app — el primer paso del
                recorrido empieza el día que abren la caja.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-medium bg-pearl text-burgundy rounded-full px-6 py-3 group-hover:bg-blush transition-colors">
                Mira la app en acción <span aria-hidden>→</span>
              </span>
            </div>
          </motion.a>
        </Reveal>
      </div>
    </section>
  );
}
