"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import type { Product } from "@/lib/products";

const accentClass: Record<Product["accent"], string> = {
  blush: "bg-blush",
  champagne: "bg-champagne",
};

const categories: Product["category"][] = [
  "Kits experienciales",
  "Joyería",
  "Alto valor",
];

export default function CatalogGrid({ products }: { products: Product[] }) {
  return (
    <section className="bg-pearl py-16 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        {categories.map((category, ci) => {
          const items = products.filter((p) => p.category === category);
          if (items.length === 0) return null;
          return (
            <div key={category} className="mb-20 last:mb-0">
              <Reveal>
                <h2 className="font-display text-2xl sm:text-3xl text-burgundy mb-8 flex items-center gap-3">
                  {category}
                  <span className="h-px flex-1 bg-line" />
                </h2>
              </Reveal>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {items.map((it, i) => (
                  <Reveal key={it.slug} delay={(ci * items.length + i) * 0.06} className="h-full">
                    <Link href={`/tienda/${it.slug}`} className="block h-full">
                      <motion.article
                        whileHover={{ y: -10 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="group h-full flex flex-col bg-pearl rounded-3xl overflow-hidden shadow-soft hover:shadow-elevated transition-elevate border border-white/60"
                      >
                        <div
                          className={`relative aspect-[4/5] w-full ${accentClass[it.accent]} flex items-center justify-center overflow-hidden ${!it.launch ? "grayscale-[35%] opacity-80" : ""}`}
                        >
                          <span
                            className={`absolute top-4 left-4 text-[10px] tracking-luxe uppercase font-medium rounded-full px-3 py-1.5 shadow-floating border backdrop-blur-md ${
                              it.launch
                                ? "bg-pearl/80 text-crimson border-white/60"
                                : "bg-burgundy/80 text-pearl border-pearl/20"
                            }`}
                          >
                            {it.launch ? "✦ Disponible ahora" : "🕐 Próximamente"}
                          </span>
                          <motion.span
                            className="text-7xl drop-shadow-sm"
                            animate={{ y: [0, -14, 0], rotate: [0, -6, 6, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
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
                            <span className="font-display text-lg text-burgundy">{it.price}</span>
                            <motion.span whileHover={{ x: 4 }} className="text-sm font-medium text-crimson">
                              {it.launch ? "Ver detalle →" : "Notifícame →"}
                            </motion.span>
                          </div>
                        </div>
                      </motion.article>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
