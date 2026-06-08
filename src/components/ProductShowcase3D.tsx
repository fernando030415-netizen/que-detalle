"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * "Detalles en 3D" — un carrusel de escaparate a pantalla completa que
 * presenta los productos insignia de Qué Detalle como si fueran piezas
 * de colección flotando en el espacio: una sola pieza al frente, gigante
 * y nítida, con sus vecinas desenfocadas a los lados — todo sobre un
 * fondo de color que cambia con cada pieza y un texto fantasma enorme
 * detrás, en una tipografía de afiche que contrasta a propósito con la
 * serif editorial del resto de la marca. El gesto de marca: cada detalle
 * merece su propio escenario.
 */

const SHOWCASE = [
  {
    src: "/productos/ramo-elegancia-eterna/principal.png",
    name: "Ramo Elegancia Eterna",
    bg: "#7c1c38",
    panel: "#a8425f",
  },
  {
    src: "/productos/por-siempre-a-tu-lado/principal.png",
    name: "Por Siempre a Tu Lado",
    bg: "#f3c4d8",
    panel: "#f6d3e1",
  },
  {
    src: "/productos/caja-sorpresa-borgona/principal.png",
    name: "Caja Sorpresa Borgoña",
    bg: "#c23146",
    panel: "#d65d6e",
  },
  {
    src: "/productos/brindis-y-dulzura/principal.png",
    name: "Brindis & Dulzura",
    bg: "#f0dcb8",
    panel: "#f5e8d2",
  },
  {
    src: "/productos/abrazo-de-peluche/principal.png",
    name: "Abrazo de Peluche",
    bg: "#e8a8c0",
    panel: "#f0c2d4",
  },
  {
    src: "/productos/cumpleanos-de-lujo/principal.png",
    name: "Cumpleaños de Lujo",
    bg: "#d4af37",
    panel: "#e3c869",
  },
];

type Role = "center" | "left" | "right" | "back" | "hidden";

const ease = "cubic-bezier(0.4, 0, 0.2, 1)";

export default function ProductShowcase3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    SHOWCASE.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    return () => {
      if (lockTimer.current) clearTimeout(lockTimer.current);
    };
  }, []);

  const navigate = (dir: "next" | "prev") => {
    if (isAnimating) return;
    setIsAnimating(true);
    const len = SHOWCASE.length;
    setActiveIndex((prev) => (dir === "next" ? (prev + 1) % len : (prev + len - 1) % len));
    lockTimer.current = setTimeout(() => setIsAnimating(false), 650);
  };

  const len = SHOWCASE.length;
  const center = activeIndex;
  const left = (activeIndex + len - 1) % len;
  const right = (activeIndex + 1) % len;
  const back = (activeIndex + 2) % len;

  const roleOf = (i: number): Role =>
    i === center ? "center" : i === left ? "left" : i === right ? "right" : i === back ? "back" : "hidden";

  const styleForRole = (role: Role): React.CSSProperties => {
    const base: React.CSSProperties = {
      position: "absolute",
      aspectRatio: "0.6 / 1",
      transition: `transform 650ms ${ease}, filter 650ms ${ease}, opacity 650ms ${ease}, left 650ms ${ease}`,
      willChange: "transform, filter, opacity",
    };
    switch (role) {
      case "center":
        return {
          ...base,
          left: "50%",
          bottom: isMobile ? "22%" : 0,
          height: isMobile ? "60%" : "92%",
          transform: `translateX(-50%) scale(${isMobile ? 1.25 : 1.68})`,
          filter: "blur(0px)",
          opacity: 1,
          zIndex: 20,
        };
      case "left":
        return {
          ...base,
          left: isMobile ? "20%" : "30%",
          bottom: isMobile ? "32%" : "12%",
          height: isMobile ? "16%" : "28%",
          transform: "translateX(-50%) scale(1)",
          filter: "blur(2px)",
          opacity: 0.85,
          zIndex: 10,
        };
      case "right":
        return {
          ...base,
          left: isMobile ? "80%" : "70%",
          bottom: isMobile ? "32%" : "12%",
          height: isMobile ? "16%" : "28%",
          transform: "translateX(-50%) scale(1)",
          filter: "blur(2px)",
          opacity: 0.85,
          zIndex: 10,
        };
      case "back":
        return {
          ...base,
          left: "50%",
          bottom: isMobile ? "32%" : "12%",
          height: isMobile ? "13%" : "22%",
          transform: "translateX(-50%) scale(1)",
          filter: "blur(4px)",
          opacity: 1,
          zIndex: 5,
        };
      case "hidden":
        return {
          ...base,
          left: "50%",
          bottom: isMobile ? "32%" : "12%",
          height: isMobile ? "13%" : "22%",
          transform: "translateX(-50%) scale(0.9)",
          filter: "blur(6px)",
          opacity: 0,
          zIndex: 1,
          pointerEvents: "none",
        };
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: SHOWCASE[activeIndex].bg,
        transition: `background-color 650ms ${ease}`,
        fontFamily: "var(--font-body), 'Inter', sans-serif",
      }}
    >
      <div className="relative w-full" style={{ height: "100vh", overflow: "hidden" }}>
        {/* Textura de grano — sutileza táctil sobre el color plano */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='linear' slope='0.08'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "200px 200px",
            backgroundRepeat: "repeat",
          }}
        />

        {/* Texto fantasma gigante — la tipografía de afiche, deliberadamente distinta a la serif de la marca */}
        <div
          aria-hidden
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none"
          style={{ zIndex: 2, top: "18%" }}
        >
          <span
            style={{
              fontFamily: "var(--font-poster), 'Anton', sans-serif",
              fontSize: "clamp(90px, 28vw, 380px)",
              fontWeight: 900,
              color: "#ffffff",
              opacity: 1,
              lineHeight: 1,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
            }}
          >
            PÍDELO YA
          </span>
        </div>


        {/* Carrusel de productos */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {SHOWCASE.map((item, i) => (
            <div key={item.src} style={styleForRole(roleOf(i))}>
              <img
                src={item.src}
                alt={item.name}
                width="100%"
                height="100%"
                style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom center" }}
                draggable={false}
              />
            </div>
          ))}
        </div>

        {/* Texto inferior izquierdo + controles */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24"
          style={{ zIndex: 60, maxWidth: 320 }}
        >
          <p
            className="font-bold uppercase tracking-widest mb-2 sm:mb-3 text-base sm:text-[22px]"
            style={{ color: "#ffffff", opacity: 0.95, letterSpacing: "0.02em" }}
          >
            Detalles que se sienten
          </p>
          <p
            className="hidden sm:block text-xs sm:text-sm mb-4 sm:mb-5"
            style={{ color: "#ffffff", opacity: 0.85, lineHeight: 1.6 }}
          >
            Cada pieza está pensada al detalle, lista para sorprender desde
            que se abre la caja. Anchetas, flores y regalos curados a mano —
            el gesto perfecto para decir lo que sientes.
          </p>
          <div className="flex items-center gap-3">
            <NavButton onClick={() => navigate("prev")} aria-label="Anterior">
              <ArrowLeft size={26} strokeWidth={2.25} />
            </NavButton>
            <NavButton onClick={() => navigate("next")} aria-label="Siguiente">
              <ArrowRight size={26} strokeWidth={2.25} />
            </NavButton>
          </div>
        </div>

        {/* Enlace inferior derecho */}
        <a
          href="/tienda"
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center gap-2 sm:gap-3 group no-underline uppercase"
          style={{
            zIndex: 60,
            fontFamily: "var(--font-poster), 'Anton', sans-serif",
            fontSize: "clamp(20px, 4vw, 56px)",
            fontWeight: 400,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          <span className="transition-opacity duration-200 opacity-95 group-hover:opacity-100">
            Ver catálogo
          </span>
          <ArrowRight
            className="w-5 h-5 sm:w-8 sm:h-8 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={2.25}
          />
        </a>
      </div>
    </div>
  );
}

function NavButton({
  children,
  onClick,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-white"
      style={{
        backgroundColor: hovered ? "rgba(255,255,255,0.12)" : "transparent",
        border: "2px solid #ffffff",
        transform: hovered ? "scale(1.08)" : "scale(1)",
        transition: "transform 150ms, background-color 150ms",
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
