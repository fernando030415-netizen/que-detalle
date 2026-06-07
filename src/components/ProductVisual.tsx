"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Muestra la foto real del producto si existe en /public; si no
 * existe (o aún no la has subido), cae automáticamente al emoji
 * animado como respaldo. Así puedes ir agregando fotos de a poco
 * sin que nada se vea roto mientras tanto.
 *
 * Las fotos vienen en PNG sin fondo — el producto "flota" sobre la
 * tarjeta. Para que se sienta como un objeto real (y no una pegatina)
 * le damos:
 *   1. Una sombra de contacto ovalada en el piso de la tarjeta —
 *      ancla el objeto al espacio en vez de dejarlo suspendido.
 *   2. Un drop-shadow suave en tono borgoña sobre la propia silueta —
 *      le da volumen y separación del fondo.
 *   3. Una flotación constante y sutil + una reacción de "despegue"
 *      al pasar el cursor — el detalle de movimiento que hace que
 *      sienta vivo, no estático.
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
      <div className="absolute inset-0 flex items-center justify-center p-7 sm:p-9">
        {/* Sombra de contacto — ancla el objeto "flotante" al piso de la tarjeta */}
        <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[58%] h-[13%] rounded-[50%] bg-burgundy/20 blur-xl" />

        <motion.img
          src={image}
          alt={alt}
          className="relative w-full h-full object-contain [filter:drop-shadow(0_22px_28px_rgba(139,30,63,0.22))]"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: [0, -9, 0],
            scale: 1,
          }}
          transition={{
            opacity: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
            scale: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6,
            },
          }}
          whileHover={{
            scale: 1.045,
            rotate: -1.2,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
        />
      </div>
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
