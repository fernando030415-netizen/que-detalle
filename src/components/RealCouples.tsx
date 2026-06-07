"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const stories = [
  {
    names: "Valentina & Mateo",
    quote: "Hicimos el reto de la 'cita misteriosa' y terminamos llorando de risa. Ya llevamos 8 semanas seguidas sin fallar ninguna.",
    tag: "Reto de conexión · 8 semanas activos",
    emoji: "💌",
  },
  {
    names: "Daniela & Santiago",
    quote: "Ganamos el sorteo del mes y la cena que nos regalaron fue la primera salida 'solo nosotros' desde que nació nuestra hija.",
    tag: "Ganadores · Sorteo de Marzo",
    emoji: "🏆",
  },
  {
    names: "Camila & Andrés",
    quote: "El ritual de la carta nos hizo decirnos cosas que llevábamos años sin decirnos. Lo guardamos como un tesoro.",
    tag: "Manual de Pareja · Semana 12",
    emoji: "📖",
  },
];

export default function RealCouples() {
  return (
    <section id="parejas" className="bg-burgundy py-28 px-6 sm:px-10 relative overflow-hidden">
      {/* Destellos decorativos */}
      <motion.div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-crimson/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 -right-10 w-80 h-80 rounded-full bg-gold/10 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="relative max-w-6xl mx-auto">
        <Reveal>
          <p className="text-[12px] tracking-luxe uppercase text-gold font-medium mb-3">
            ✦ Parejas reales, momentos reales
          </p>
          <h2 className="font-display text-4xl sm:text-5xl max-w-2xl leading-tight mb-16 text-pearl">
            No te lo contamos nosotros.{" "}
            <span className="italic text-blush">Te lo cuentan ellos.</span>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {stories.map((s, i) => (
            <Reveal key={s.names} delay={i * 0.12} className="h-full">
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="h-full flex flex-col gap-5 bg-pearl/[0.06] border border-pearl/15 rounded-3xl p-7 backdrop-blur-sm shadow-[0_20px_60px_-15px_rgba(0,0,0,0.35)] hover:shadow-[0_30px_80px_-15px_rgba(0,0,0,0.45)] transition-elevate"
              >
                <div className="flex items-center gap-3">
                  <motion.span
                    className="text-3xl"
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                  >
                    {s.emoji}
                  </motion.span>
                  <div className="aspect-square w-12 rounded-full bg-gradient-to-br from-blush to-gold/60 flex items-center justify-center text-burgundy text-xs font-display italic">
                    {s.names.split(" & ").map((n) => n[0]).join("")}
                  </div>
                </div>
                <p className="font-display italic text-lg text-pearl/90 leading-relaxed flex-1">
                  “{s.quote}”
                </p>
                <div>
                  <p className="text-pearl font-medium text-sm">{s.names}</p>
                  <p className="text-blush/70 text-xs mt-1">{s.tag}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3}>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 bg-pearl/[0.06] border border-pearl/15 rounded-3xl p-8">
            <p className="font-display italic text-xl sm:text-2xl text-pearl text-center sm:text-left">
              ¿Y si tu historia es la próxima que compartimos?
            </p>
            <motion.a
              href="#colecciones"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 22 }}
              className="shrink-0 bg-gold text-burgundy text-sm font-medium rounded-full px-8 py-4 shadow-glow-gold hover:bg-blush transition-colors transition-elevate"
            >
              Empieza tu experiencia
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
