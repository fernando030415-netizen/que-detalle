"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import type { Product } from "@/lib/products";

const accentClass: Record<Product["accent"], string> = {
  blush: "bg-gradient-to-br from-blush to-champagne",
  champagne: "bg-gradient-to-br from-champagne to-blush",
};

export default function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  return (
    <>
      <section className="bg-pearl pt-32 pb-24 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/tienda"
            className="inline-block text-sm font-medium text-burgundy/60 hover:text-crimson transition-colors mb-8"
          >
            ← Volver al catálogo
          </Link>

          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <Reveal>
              <div className={`relative aspect-square w-full rounded-[2.5rem] ${accentClass[product.accent]} flex items-center justify-center overflow-hidden shadow-elevated`}>
                <motion.span
                  className="text-[8rem] sm:text-[10rem] drop-shadow-sm"
                  animate={{ y: [0, -16, 0], rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  {product.emoji}
                </motion.span>
                <span className="absolute bottom-6 right-6 text-[11px] tracking-luxe uppercase text-burgundy/40">
                  foto / video real
                </span>
                <motion.div
                  className="absolute -top-10 -left-10 w-44 h-44 rounded-full bg-pearl/40 blur-3xl"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <span className="text-[11px] tracking-luxe uppercase text-crimson font-medium">
                {product.tag} · {product.category}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl text-burgundy mt-3 mb-5 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mb-6">
                <p className="font-display text-2xl text-burgundy">{product.price}</p>
                {!product.launch && (
                  <span className="text-[10px] tracking-luxe uppercase font-medium bg-burgundy text-pearl rounded-full px-3 py-1.5 shadow-floating">
                    🕐 Próximamente
                  </span>
                )}
              </div>
              <p className="text-burgundy/70 leading-relaxed mb-8 max-w-lg">
                {product.longDesc}
              </p>

              <div className="bg-champagne/40 rounded-2xl p-6 mb-8 shadow-soft border border-white/50">
                <p className="text-[11px] tracking-luxe uppercase text-burgundy/50 mb-4">
                  Qué incluye
                </p>
                <ul className="space-y-3">
                  {product.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-burgundy/80">
                      <span className="text-crimson mt-0.5">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {product.launch ? (
                <>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.a
                      href={`https://wa.me/573000000000?text=${encodeURIComponent(
                        `¡Hola! Quiero regalar el ${product.name} (${product.price}) 🎁`
                      )}`}
                      target="_blank"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 400, damping: 22 }}
                      className="inline-flex items-center justify-center gap-2 text-sm font-medium bg-burgundy text-pearl rounded-full px-8 py-4 shadow-floating hover:bg-crimson transition-colors transition-elevate"
                    >
                      💬 Regalar por WhatsApp
                    </motion.a>
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 400, damping: 22 }}
                      className="inline-flex items-center justify-center gap-2 text-sm font-medium bg-pearl border border-burgundy/20 text-burgundy rounded-full px-8 py-4 shadow-soft hover:shadow-floating hover:border-burgundy/40 transition-elevate"
                    >
                      🎁 Agregar a mi caja
                    </motion.a>
                  </div>
                  <p className="text-xs text-burgundy/50 mt-4">
                    ✨ Cada compra activa tu acceso al ecosistema Qué Detalle: retos, sorteos y experiencias para vivir en pareja.
                  </p>
                </>
              ) : (
                <>
                  <motion.a
                    href={`https://wa.me/573000000000?text=${encodeURIComponent(
                      `¡Hola! Quiero que me avisen cuando esté disponible el ${product.name} 🕐`
                    )}`}
                    target="_blank"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    className="inline-flex items-center justify-center gap-2 text-sm font-medium bg-burgundy text-pearl rounded-full px-8 py-4 shadow-floating hover:bg-crimson transition-colors transition-elevate w-max"
                  >
                    🔔 Avísenme cuando esté disponible
                  </motion.a>
                  <p className="text-xs text-burgundy/50 mt-4">
                    ✨ Esta pieza llegará pronto a la colección Qué Detalle — sé de los primeros en saberlo.
                  </p>
                </>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-champagne/30 py-20 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <h2 className="font-display text-3xl text-burgundy mb-10">
                También te puede{" "}
                <span className="italic text-crimson">enamorar</span>
              </h2>
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.1} className="h-full">
                  <Link href={`/tienda/${p.slug}`} className="block h-full">
                    <motion.article
                      whileHover={{ y: -8 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22 }}
                      className="h-full flex flex-col bg-pearl rounded-3xl overflow-hidden shadow-soft hover:shadow-elevated transition-elevate border border-white/60"
                    >
                      <div className={`aspect-[4/5] w-full ${p.accent === "blush" ? "bg-blush" : "bg-champagne"} flex items-center justify-center`}>
                        <span className="text-6xl">{p.emoji}</span>
                      </div>
                      <div className="p-6 flex flex-col gap-2 flex-1">
                        <h3 className="font-display text-xl text-burgundy">{p.name}</h3>
                        <p className="text-sm text-burgundy/60 flex-1 leading-relaxed">{p.desc}</p>
                        <span className="font-display text-base text-burgundy">{p.price}</span>
                      </div>
                    </motion.article>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
