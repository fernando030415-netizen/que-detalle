"use client";

import { motion } from "framer-motion";
import { Home, Compass, HeartHandshake, MessagesSquare } from "lucide-react";
import Reveal from "./Reveal";

/**
 * "Caja de herramientas para parejas" — un vistazo a lo que vive
 * dentro de la app más allá de los retos: planes para la casa y la
 * calle, ejercicios o pequeñas terapias para hacer juntos, y técnicas
 * simples para resolver un conflicto sin que escale.
 */

const groups = [
  {
    title: "Dentro de casa",
    icon: Home,
    from: "#f8c8dc",
    to: "#d72638",
    desc: "Planes de bajo esfuerzo y alta conexión, para esas noches en las que no quieren salir.",
    items: ["Noche de juegos sin pantallas", "Spa casero para dos", "Cocinar a ciegas"],
  },
  {
    title: "Fuera de casa",
    icon: Compass,
    from: "#d4af37",
    to: "#8b1e3f",
    desc: "Ideas para salir de la rutina — desde caminatas hasta citas sorpresa armadas por la app.",
    items: ["Caminata al atardecer", "Cita a ciegas cerca de casa", "Picnic improvisado"],
  },
  {
    title: "Ejercicios y terapias en pareja",
    icon: HeartHandshake,
    from: "#8b1e3f",
    to: "#f4e1c6",
    desc: "Micro-rituales inspirados en terapia de pareja, pensados para hacerse en minutos, no en sesiones.",
    items: ["5 minutos de contacto visual", "Diario de gratitud compartido", "Check-in semanal guiado"],
  },
  {
    title: "Resolver un conflicto",
    icon: MessagesSquare,
    from: "#d72638",
    to: "#d4af37",
    desc: "Técnicas simples y probadas para bajarle el tono a una discusión antes de que crezca.",
    items: ["La pausa de los 20 minutos", "Hablar en primera persona", "Repetir lo que escuchaste"],
  },
];

export default function CoupleToolkit() {
  return (
    <section id="caja-de-herramientas" className="relative bg-pearl py-28 px-6 sm:px-10 overflow-hidden">
      {/* Resplandor sutil de fondo */}
      <motion.div
        aria-hidden
        className="absolute top-1/3 right-[-10%] w-[30rem] h-[30rem] rounded-full bg-blush/40 blur-[150px] pointer-events-none"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-6xl mx-auto">
        <Reveal>
          <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3">
            ✦ Más allá de los retos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl max-w-2xl leading-tight mb-5 text-burgundy">
            Una caja de herramientas{" "}
            <span className="italic text-crimson">para construir, cuidar y reparar</span> la relación.
          </h2>
          <p className="text-[15px] sm:text-base text-burgundy/55 max-w-xl leading-relaxed mb-16">
            No todo es un juego. Dentro de la app también encuentran planes
            para la casa y la calle, pequeños ejercicios inspirados en
            terapia de pareja, y técnicas simples para esos días en que
            las cosas no fluyen tan fácil.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <Reveal key={g.title} delay={i * 0.1} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative h-full rounded-[2rem] bg-white border border-burgundy/[0.06] shadow-soft hover:shadow-elevated transition-elevate p-8 flex flex-col overflow-hidden"
                >
                  {/* Halo de gradiente que aparece al hover */}
                  <div
                    className="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-25 blur-2xl transition-opacity duration-500"
                    style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
                  />

                  <div
                    className="relative w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm"
                    style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
                  >
                    <Icon size={20} strokeWidth={1.75} className="text-pearl" />
                  </div>

                  <h3 className="relative font-display text-2xl mb-2 text-burgundy">{g.title}</h3>
                  <p className="relative text-sm text-burgundy/55 leading-relaxed mb-6 max-w-md">
                    {g.desc}
                  </p>

                  <div className="relative mt-auto flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-semibold text-burgundy/60 bg-champagne/70 border border-burgundy/[0.06] rounded-full px-3.5 py-1.5 group-hover:text-burgundy group-hover:border-burgundy/20 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
