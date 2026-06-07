"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const items = [
  {
    tag: "Kit insignia",
    emoji: "🎁",
    name: "Kit Complicidad",
    price: "$ 280.000 COP",
    desc: "Joyería de pareja, ritual sensorial con velas y acceso a retos y sorteos del ecosistema Qué Detalle.",
    accent: "bg-blush",
  },
  {
    tag: "Joyería",
    emoji: "💞",
    name: "Dúo Coordenadas",
    price: "$ 195.000 COP",
    desc: "Pulseras grabadas con la fecha o el lugar que marcó su historia. Edición numerada.",
    accent: "bg-champagne",
  },
  {
    tag: "Alto valor",
    emoji: "🌟",
    name: "Caja Origen",
    price: "$ 890.000 COP",
    desc: "Curaduría de lujo: joyería, aromas de autor y una experiencia para vivir juntos.",
    accent: "bg-blush",
  },
];

export default function FeaturedKit() {
  return (
    <section id="colecciones" className="bg-champagne/40 py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-6">
            <div>
              <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3">
                ✦ Colecciones
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-burgundy max-w-xl leading-tight">
                Regalos que se sienten,{" "}
                <span className="italic text-crimson">no solo se abren.</span>
              </h2>
            </div>
            <a
              href="#"
              className="text-sm font-medium text-burgundy border-b-2 border-gold pb-1 hover:text-crimson transition-colors w-max"
            >
              Ver todo el catálogo →
            </a>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((it, i) => (
            <Reveal key={it.name} delay={i * 0.12} className="h-full">
              <motion.article
                whileHover={{ y: -12 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group h-full flex flex-col bg-pearl rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-burgundy/15 transition-shadow"
              >
                <div className={`relative aspect-[4/5] w-full ${it.accent} flex items-center justify-center overflow-hidden`}>
                  <motion.span
                    className="text-7xl drop-shadow-sm"
                    animate={{ y: [0, -14, 0], rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                  >
                    {it.emoji}
                  </motion.span>
                  <span className="absolute bottom-4 right-4 text-[11px] tracking-luxe uppercase text-burgundy/40">
                    foto / video real
                  </span>
                </div>
                <div className="p-7 flex flex-col gap-3 flex-1">
                  <span className="text-[11px] tracking-luxe uppercase text-crimson font-medium">
                    {it.tag}
                  </span>
                  <h3 className="font-display text-2xl text-burgundy">{it.name}</h3>
                  <p className="text-sm text-burgundy/60 leading-relaxed flex-1">
                    {it.desc}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-display text-lg text-burgundy">
                      {it.price}
                    </span>
                    <motion.span
                      whileHover={{ x: 4 }}
                      className="text-sm font-medium text-crimson"
                    >
                      Regala esto →
                    </motion.span>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
