"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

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
      className={`fixed top-0 left-0 right-0 z-30 px-6 sm:px-10 py-5 flex items-center justify-between transition-colors duration-500 ${
        scrolled
          ? "bg-ink/80 backdrop-blur-md border-b border-cream/10 text-cream"
          : "bg-transparent text-cream"
      }`}
    >
      <a href="/" className="font-display text-2xl tracking-luxe uppercase">
        Qué Detalle
      </a>
      <nav className="hidden md:flex items-center gap-10 text-xs tracking-luxe uppercase font-body">
        <a href="#ocasiones" className="hover:text-gold-soft transition-colors">
          Ocasiones
        </a>
        <a href="#colecciones" className="hover:text-gold-soft transition-colors">
          Colecciones
        </a>
        <a href="#ecosistema" className="hover:text-gold-soft transition-colors">
          El Kit + App
        </a>
      </nav>
      <a
        href="#colecciones"
        className="text-xs tracking-luxe uppercase border border-cream/40 rounded-full px-5 py-2.5 hover:bg-cream hover:text-ink transition-colors"
      >
        Regalar ahora
      </a>
    </motion.header>
  );
}
