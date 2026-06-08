"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Magnetic from "./Magnetic";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-30 px-6 sm:px-10 py-4 flex items-center justify-between text-burgundy transition-all duration-500 ${
        scrolled
          ? "bg-pearl/70 backdrop-blur-2xl backdrop-saturate-150 shadow-soft border-b border-white/40"
          : "bg-pearl/35 backdrop-blur-xl border-b border-white/20"
      }`}
    >
      <a href="/" className="font-display text-2xl tracking-wide flex items-center gap-2">
        <motion.img
          src="/brand/logo.png"
          alt="Qué Detalle"
          className="h-8 w-8 sm:h-9 sm:w-9 object-contain"
          animate={{ rotate: [0, -6, 6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <span>Qué Detalle</span>
      </a>
      <nav className="hidden md:flex items-center gap-9 text-[13px] font-medium tracking-wide">
        <a href="#ecosistema" className="hover:text-crimson transition-colors">La app</a>
        <a href="#ocasiones" className="hover:text-crimson transition-colors">Crecer juntos</a>
        <a href="#colecciones" className="hover:text-crimson transition-colors">Detalles</a>
        <a href="#parejas" className="hover:text-crimson transition-colors">Parejas reales</a>
      </nav>
      <Magnetic strength={0.3}>
        <motion.a
          href="#colecciones"
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="inline-block text-[13px] font-medium tracking-wide bg-burgundy text-pearl rounded-full px-6 py-2.5 hover:bg-crimson transition-colors shadow-floating"
        >
          Regalar ahora
        </motion.a>
      </Magnetic>
    </motion.header>
  );
}
