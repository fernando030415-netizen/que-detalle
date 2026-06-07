"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";
import ProductVisual from "./ProductVisual";
import { launchProducts } from "@/lib/products";

const ease = [0.22, 1, 0.36, 1] as const;

// Tres piezas del catálogo real, presentadas como un collage editorial —
// no como "tarjetas de producto", sino como recortes de una revista de lujo.
const collage = [
  { ...launchProducts[0], rotate: -7, top: "4%", left: "8%", w: "w-44 sm:w-56" },
  { ...launchProducts[4], rotate: 5, top: "30%", left: "44%", w: "w-36 sm:w-48" },
  { ...launchProducts[3], rotate: -4, top: "60%", left: "6%", w: "w-32 sm:w-44" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 50, damping: 22, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 50, damping: 22, mass: 0.6 });
  const px1 = useTransform(sx, [0, 1], ["-2.5%", "2.5%"]);
  const py1 = useTransform(sy, [0, 1], ["-2.5%", "2.5%"]);
  const px2 = useTransform(sx, [0, 1], ["3%", "-3%"]);
  const py2 = useTransform(sy, [0, 1], ["3%", "-3%"]);
  const px3 = useTransform(sx, [0, 1], ["-1.5%", "1.5%"]);
  const py3 = useTransform(sy, [0, 1], ["1.5%", "-1.5%"]);
  const parallax = [
    { x: px1, y: py1 },
    { x: px2, y: py2 },
    { x: px3, y: py3 },
  ];
  const glowLeft = useTransform(sx, (v) => `${v * 100}%`);
  const glowTop = useTransform(sy, (v) => `${v * 100}%`);

  return (
    <section
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width);
        my.set((e.clientY - rect.top) / rect.height);
      }}
      className="relative min-h-screen w-full overflow-hidden bg-[linear-gradient(155deg,#2c0a18_0%,#5c1530_38%,#8b1e3f_72%,#3d0f1f_100%)]"
    >
      {/* Textura de grano + resplandor dorado que sigue al cursor */}
      <motion.div
        className="absolute w-[44rem] h-[44rem] rounded-full pointer-events-none mix-blend-soft-light hidden sm:block"
        style={{
          left: glowLeft,
          top: glowTop,
          x: "-50%",
          y: "-50%",
          background:
            "radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(215,38,56,0.10) 45%, transparent 72%)",
        }}
      />
      <div className="absolute inset-0 opacity-[0.05] mix-blend-overlay [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:3px_3px]" />

      {/* Etiqueta vertical estilo editorial — rompe la simetría */}
      <div className="hidden lg:flex absolute right-8 top-0 bottom-0 items-center z-10">
        <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] tracking-[0.35em] uppercase text-pearl/40 font-medium">
          Crecer en pareja · Edición 2026
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto min-h-screen px-6 sm:px-10 lg:px-16 grid lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 pt-28 pb-20 lg:pt-24 lg:pb-24">
        {/* Columna del mensaje — anclada a la izquierda, sin centrar nada */}
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="font-body text-[11px] tracking-[0.3em] uppercase text-gold/90 font-medium mb-7 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-gold/60" />
            El primer ecosistema de crecimiento para parejas
          </motion.p>

          <h1 className="font-display text-pearl tracking-tight [text-wrap:balance]">
            <motion.span
              className="block text-2xl sm:text-3xl text-pearl/60 italic font-light leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
            >
              Olvida las apps de citas.
            </motion.span>
            <motion.span
              className="block text-6xl sm:text-7xl lg:text-8xl leading-[1.02] my-2"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease }}
            >
              Esto es{" "}
              <span className="relative inline-block text-gold">
                entrenamiento
                <motion.span
                  aria-hidden
                  className="absolute -inset-x-2 -inset-y-1 -z-10 rounded-full bg-crimson/25 blur-2xl"
                  animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.95, 1.05, 0.95] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>{" "}
              de pareja.
            </motion.span>
            <motion.span
              className="block text-3xl sm:text-4xl lg:text-5xl text-pearl/85 font-light italic leading-snug"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6, ease }}
            >
              Retos que los acercan, conversaciones
              <br />que sanan, y citas reales como premio.
            </motion.span>
          </h1>

          <motion.p
            className="mt-8 text-pearl/55 font-body text-base sm:text-[1.05rem] leading-relaxed border-l-2 border-gold/40 pl-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease }}
          >
            Una app que guía a la pareja a comunicarse mejor, propone retos
            semanales que fortalecen la relación de verdad — y los premia con
            cenas y experiencias gratis en restaurantes aliados, que canjean
            creando un video colaborativo con el negocio. Todos ganan: ustedes
            viven la experiencia, y la marca gana promoción genuina.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease }}
          >
            <Magnetic>
              <motion.a
                href="#ecosistema"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="inline-flex items-center gap-2 font-body text-sm font-medium bg-gold text-burgundy rounded-full pl-6 pr-2 py-2 shadow-glow-gold hover:bg-pearl transition-colors"
              >
                Descubre cómo funciona
                <span className="grid place-items-center w-9 h-9 rounded-full bg-burgundy text-pearl text-base">
                  →
                </span>
              </motion.a>
            </Magnetic>
            <a
              href="#colecciones"
              className="group inline-flex items-center gap-2 font-body text-sm text-pearl/70 hover:text-pearl transition-colors"
            >
              <span className="border-b border-pearl/30 group-hover:border-gold pb-0.5 transition-colors">
                Ver los detalles que acompañan el camino
              </span>
              <span className="transition-transform group-hover:translate-x-1">↗</span>
            </a>
          </motion.div>
        </div>

        {/* Columna visual — collage editorial asimétrico, no una galería estándar */}
        <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] hidden md:block">
          {collage.map((item, i) => (
            <motion.div
              key={item.slug}
              className={`absolute ${item.w} aspect-[4/5] rounded-2xl overflow-hidden shadow-floating border border-pearl/15 ${
                item.accent === "blush" ? "bg-blush" : "bg-champagne"
              }`}
              style={{ top: item.top, left: item.left, x: parallax[i].x, y: parallax[i].y }}
              initial={{ opacity: 0, y: 40, rotate: 0, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, rotate: item.rotate, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.5 + i * 0.18, ease }}
              whileHover={{ rotate: 0, scale: 1.04, zIndex: 20 }}
            >
              <div className="relative w-full h-full">
                <ProductVisual image={item.image} emoji={item.emoji} alt={item.name} emojiSize="text-5xl" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-burgundy/70 via-burgundy/10 to-transparent p-4">
                <p className="text-pearl text-[11px] tracking-[0.2em] uppercase font-medium">{item.tag}</p>
                <p className="text-pearl/80 text-sm font-display italic">{item.name}</p>
              </div>
            </motion.div>
          ))}

          {/* Sello dorado flotante — firma de marca, no un botón ni una métrica */}
          <motion.div
            className="absolute bottom-2 right-2 sm:right-6 grid place-items-center w-28 h-28 rounded-full border border-gold/40 text-center"
            initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 1.1, ease }}
          >
            <motion.div
              className="absolute inset-0 rounded-full border border-gold/20"
              animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.15, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="font-display italic text-gold text-sm leading-tight px-3">
              Curado<br />a mano
            </span>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-7 left-6 sm:left-10 lg:left-16 z-10 text-pearl/40 text-[11px] tracking-luxe uppercase flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          ↓
        </motion.span>
        Desplázate para descubrir el ecosistema completo
      </motion.div>
    </section>
  );
}
