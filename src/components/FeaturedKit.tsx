"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { launchProducts } from "@/lib/products";

const items = launchProducts.map((p) => ({
  slug: p.slug,
  tag: p.tag,
  emoji: p.emoji,
  name: p.name,
  price: p.price,
  desc: p.desc,
  accent: p.accent === "blush" ? "bg-blush" : "bg-champagne",
}));

export default function FeaturedKit() {
  return (
    <section id="colecciones" className="bg-champagne/40 py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-6">
            <div>
              <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3">
                ✦ Disponibles para regalar ahora
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-burgundy max-w-xl leading-tight">
                Regalos que se sienten,{" "}
                <span className="italic text-crimson">no solo se abren.</span>
              </h2>
            </div>
            <Link
              href="/tienda"
              className="text-sm font-medium text-burgundy border-b-2 border-gold pb-1 hover:text-crimson transition-colors w-max"
            >
              Ver todo el catálogo →
            </Link>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {items.map((it, i) => (
            <Reveal key={it.name} delay={i * 0.12} className="h-full">
              <Link href={`/tienda/${it.slug}`} className="block h-full">
              <motion.article
                whileHover={{ y: -12 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group h-full flex flex-col bg-pearl rounded-3xl overflow-hidden shadow-soft hover:shadow-elevated transition-elevate"
              >
                <div className={`relative aspect-[4/5] w-full ${it.accent} flex items-center justify-center overflow-hidden`}>
                  <span className="absolute top-4 left-4 text-[10px] tracking-luxe uppercase font-medium bg-pearl/80 backdrop-blur-md text-crimson rounded-full px-3 py-1.5 shadow-floating border border-white/60">
                    ✦ Disponible ahora
                  </span>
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
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
