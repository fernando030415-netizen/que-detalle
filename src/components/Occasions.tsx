"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const occasions = [
  { name: "Comunicación", emoji: "💬", desc: "Aprendan a decir lo que sienten sin que se vuelva pelea", bg: "bg-blush" },
  { name: "Conexión diaria", emoji: "🌱", desc: "Pequeños rituales que evitan que la rutina los distancie", bg: "bg-champagne" },
  { name: "Reavivar la chispa", emoji: "🔥", desc: "Retos y sorpresas que les recuerdan por qué se eligieron", bg: "bg-blush" },
  { name: "Resolver juntos", emoji: "🤝", desc: "Herramientas guiadas para esos momentos difíciles", bg: "bg-champagne" },
];

export default function Occasions() {
  return (
    <section id="ocasiones" className="bg-pearl py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3">
            ✦ En lo que trabajamos juntos
          </p>
          <h2 className="font-display text-4xl sm:text-5xl max-w-xl leading-tight mb-16 text-burgundy">
            No se trata de la fecha en el calendario.{" "}
            <span className="italic text-crimson">Se trata de cómo se sienten todos los días.</span>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {occasions.map((o, i) => (
            <Reveal key={o.name} delay={i * 0.1} className="h-full">
              <motion.a
                href="#ecosistema"
                whileHover={{ y: -10, rotate: i % 2 === 0 ? -2 : 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className={`group ${o.bg} rounded-3xl p-8 h-full min-h-[230px] flex flex-col justify-between shadow-soft hover:shadow-elevated transition-elevate`}
              >
                <motion.span
                  className="text-4xl"
                  whileHover={{ scale: 1.3, rotate: 12 }}
                  transition={{ type: "spring", stiffness: 400, damping: 12 }}
                >
                  {o.emoji}
                </motion.span>
                <div>
                  <h3 className="font-display text-2xl mb-2 text-burgundy">{o.name}</h3>
                  <p className="text-sm text-burgundy/60 leading-relaxed">{o.desc}</p>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
