"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Muestra la foto real del producto si existe en /public; si no
 * existe (o aún no la has subido), cae automáticamente al emoji
 * animado como respaldo. Así puedes ir agregando fotos de a poco
 * sin que nada se vea roto mientras tanto.
 *
 * Precarga la imagen vía JS (en vez de confiar en onError del <img>)
 * porque en SSR el navegador puede empezar a cargar — y fallar — la
 * imagen antes de que React hidrate y conecte el manejador de error.
 */
export default function ProductVisual({
  image,
  emoji,
  alt,
  emojiSize = "text-7xl",
}: {
  image?: string;
  emoji: string;
  alt: string;
  emojiSize?: string;
}) {
  const [status, setStatus] = useState<"checking" | "ok" | "fallback">(
    image ? "checking" : "fallback"
  );

  useEffect(() => {
    if (!image) {
      setStatus("fallback");
      return;
    }
    let cancelled = false;
    setStatus("checking");
    const img = new Image();
    img.onload = () => !cancelled && setStatus("ok");
    img.onerror = () => !cancelled && setStatus("fallback");
    img.src = image;
    return () => {
      cancelled = true;
    };
  }, [image]);

  if (status === "ok" && image) {
    return (
      // Foto real "sin fondo de color": se muestra completa y limpia,
      // flotando sobre un fondo neutro — sin bloques de color detrás
      // que compitan con la fotografía del producto.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 w-full h-full object-contain p-6 sm:p-8 drop-shadow-[0_18px_34px_rgba(139,30,63,0.16)]"
      />
    );
  }

  // Mientras verificamos o si no hay foto: emoji animado de respaldo
  return (
    <>
      <motion.span
        className={`${emojiSize} drop-shadow-sm`}
        animate={{ y: [0, -14, 0], rotate: [0, -6, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ opacity: status === "checking" ? 0 : 1 }}
      >
        {emoji}
      </motion.span>
      <span className="absolute bottom-4 right-4 text-[11px] tracking-luxe uppercase text-burgundy/40">
        foto / video real
      </span>
    </>
  );
}
