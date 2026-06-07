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
      className={`fixed top-0 left-0 right-0 z-30 px-6 sm:px-10 py-4 flex items-center justify-between transition-all duration-500 ${
        scrolled
          ? "bg-pearl/70 backdrop-blur-2xl backdrop-saturate-150 shadow-soft border-b border-white/40 text-burgundy"
          : "bg-transparent text-pearl"
      }`}
    >
      <a href="/" className="font-display text-2xl tracking-wide flex items-center gap-1.5">
        <span>Qué</span>
        <motion.span
          className="text-gold"
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          ❀
        </motion.span>
        <span>Detalle</span>
      </a>
      <nav className="hidden md:flex items-center gap-9 text-[13px] font-medium tracking-wide">
        <a href="#ocasiones" className="hover:text-crimson transition-colors">Ocasiones</a>
        <a href="#colecciones" className="hover:text-crimson transition-colors">Colecciones</a>
        <a href="#parejas" className="hover:text-crimson transition-colors">Parejas reales</a>
        <a href="#ecosistema" className="hover:text-crimson transition-colors">El Kit + App</a>
      </nav>
      <Magnetic strength={0.3}>
        <motion.a
          href="#colecciones"
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className={`inline-block text-[13px] font-medium tracking-wide rounded-full px-6 py-2.5 transition-colors shadow-floating ${
            scrolled
              ? "bg-burgundy text-pearl hover:bg-crimson"
              : "bg-gold text-burgundy hover:bg-pearl"
          }`}
        >
          Regalar ahora
        </motion.a>
      </Magnetic>
    </motion.header>
  );
}
