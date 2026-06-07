"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Hero estilo "editorial de revista": una fotografía cálida a pantalla
 * completa con una tarjeta de texto superpuesta — el mismo lenguaje que
 * usan blogs y revistas de lifestyle de lujo (mucho aire, foto real,
 * tipografía serif sobria sobre una tarjeta clara).
 *
 * NOTA PARA REEMPLAZAR POR LA FOTO REAL:
 * Mientras no tengamos una fotografía de pareja/lifestyle, usamos un
 * fondo cálido que imita la profundidad y calidez de una foto (degradados
 * suaves + grano). En cuanto subas una foto a /public/hero/portada.jpg,
 * solo hay que cambiar la línea del <div className="absolute inset-0 ...">
 * de fondo por un <img src="/hero/portada.jpg" .../> — toda la tarjeta
 * y el texto quedan listos para superponerse sobre ella tal cual.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 45, damping: 24, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 45, damping: 24, mass: 0.6 });
  const bgX = useTransform(sx, [0, 1], ["-1.5%", "1.5%"]);
  const bgY = useTransform(sy, [0, 1], ["-1.5%", "1.5%"]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={(e) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width);
        my.set((e.clientY - rect.top) / rect.height);
      }}
      className="relative min-h-screen w-full overflow-hidden bg-burgundy"
    >
      {/* Fondo "fotográfico" — cálido, con profundidad y grano sutil.
          Reemplazar por <img> cuando tengamos la foto de pareja real. */}
      <motion.div
        className="absolute -inset-6"
        style={{ x: bgX, y: bgY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_28%,#e9b9a0_0%,#d98c83_28%,#a8475a_56%,#5c1530_82%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_75%,rgba(212,175,55,0.35)_0%,transparent_45%)]" />
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay [background-image:radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] [background-size:3px_3px]" />
      </motion.div>
      {/* Viñeta para que el texto respire sobre la "foto" */}
      <div className="absolute inset-0 bg-gradient-to-t from-burgundy/55 via-transparent to-burgundy/15" />
      <div className="absolute inset-0 bg-gradient-to-r from-burgundy/35 via-transparent to-transparent" />

      {/* Etiqueta de categoría flotante, esquina superior — look editorial */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease }}
        className="absolute top-24 right-6 sm:right-10 lg:right-16 z-10"
      >
        <span className="inline-flex items-center gap-2 bg-pearl/90 backdrop-blur-md text-burgundy text-[11px] tracking-[0.25em] uppercase font-medium rounded-full px-5 py-2.5 shadow-floating">
          <span className="w-1.5 h-1.5 rounded-full bg-crimson" />
          Historias reales · Edición 2026
        </span>
      </motion.div>

      {/* Composición principal: foto a sangre + tarjeta editorial superpuesta abajo */}
      <div className="relative z-10 min-h-screen flex flex-col justify-end">
        <div className="max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-16 pb-16 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease }}
            className="relative bg-pearl rounded-[2rem] shadow-floating border border-white/60 px-7 py-9 sm:px-12 sm:py-12 max-w-2xl"
          >
            <p className="font-body text-[11px] tracking-[0.3em] uppercase text-crimson font-medium mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-crimson/50" />
              El ecosistema que entrena parejas felices
            </p>

            <h1 className="font-display text-burgundy tracking-tight leading-[1.08] text-[2.1rem] sm:text-5xl lg:text-[3.4rem] [text-wrap:balance]">
              Esto no es para conseguir pareja.
              <br />
              Es para{" "}
              <span className="italic text-crimson">mejorar la que ya tienen.</span>
            </h1>

            <p className="mt-6 text-burgundy/65 font-body text-[0.95rem] sm:text-base leading-relaxed max-w-lg">
              Comunicación guiada, retos semanales que los acercan de verdad,
              y recompensas reales —como cenas gratis— que canjean creando
              un video junto al negocio aliado. Pequeños hábitos que se
              sienten, se notan y construyen algo que dura.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Magnetic>
                <motion.a
                  href="#ecosistema"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className="inline-flex items-center gap-2 font-body text-sm font-medium bg-burgundy text-pearl rounded-full pl-6 pr-2 py-2 shadow-floating hover:bg-crimson transition-colors"
                >
                  Descubre cómo funciona
                  <span className="grid place-items-center w-9 h-9 rounded-full bg-gold text-burgundy text-base">
                    →
                  </span>
                </motion.a>
              </Magnetic>
              <a
                href="#parejas"
                className="group inline-flex items-center gap-2 font-body text-sm text-burgundy/60 hover:text-crimson transition-colors"
              >
                <span className="border-b border-burgundy/25 group-hover:border-crimson pb-0.5 transition-colors">
                  Ver parejas reales contando su historia
                </span>
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 sm:left-auto sm:right-10 lg:right-16 sm:translate-x-0 z-10 text-pearl/60 text-[11px] tracking-luxe uppercase flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
      >
        Desplázate para conocer el ecosistema
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="inline-block"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
