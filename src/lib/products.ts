export type Product = {
  slug: string;
  tag: string;
  emoji: string;
  name: string;
  price: string;
  desc: string;
  longDesc: string;
  includes: string[];
  accent: "blush" | "champagne";
  category:
    | "Anchetas"
    | "Flores y Arreglos"
    | "Merch de Pareja"
    | "Experiencias Premium";
  /** true = disponible para comprar ya; false = "Próximamente" (genera expectativa sin comprometer inventario) */
  launch: boolean;
  /**
   * Ruta de la foto principal del producto, relativa a /public.
   * Ejemplo: "/productos/ramo-elegancia-eterna/principal.jpg"
   * Si está vacío o el archivo no existe, la tienda muestra el emoji animado como respaldo —
   * así puedes ir agregando fotos de a poco sin romper nada.
   */
  image?: string;
  /** Fotos adicionales para la galería de la página de detalle (opcional). */
  gallery?: string[];
};

export const products: Product[] = [
  {
    slug: "ramo-elegancia-eterna",
    tag: "Ramo grande",
    emoji: "🌹",
    name: "Ramo Elegancia Eterna",
    price: "$ 175.000 COP",
    desc: "12 rosas rojas premium envueltas en negro mate, con caja de presentación a juego — pura elegancia para decir 'pensé en ti'.",
    longDesc:
      "Un ramo de 12 rosas rojas seleccionadas a mano, envuelto en papel negro mate con acabados dorados — el gesto clásico, elevado. Viene acompañado de su caja de presentación a juego y una tarjeta con sello dorado para tu dedicatoria. El regalo perfecto para decir mucho sin decir una palabra.",
    includes: [
      "Ramo de 12 rosas rojas premium + eucalipto",
      "Envoltura en papel negro mate con cinta satinada Qué Detalle",
      "Caja de presentación a juego (negra con dorado)",
      "Tarjeta dedicatoria con sello dorado",
    ],
    accent: "blush",
    category: "Flores y Arreglos",
    launch: true,
    image: "/productos/ramo-elegancia-eterna/principal.jpg",
    gallery: [
      "/productos/ramo-elegancia-eterna/principal.jpg",
      "/productos/ramo-elegancia-eterna/detalle-1.jpg",
      "/productos/ramo-elegancia-eterna/detalle-2.jpg",
    ],
  },
  {
    slug: "por-siempre-a-tu-lado",
    tag: "Vaso tipo ancheta",
    emoji: "☕",
    name: "Por Siempre a Tu Lado",
    price: "$ 135.000 COP",
    desc: "Set de tazas personalizadas 'Por Siempre' y 'A tu Lado' + tarjeta dedicatoria, presentadas en caja de regalo — el detalle ideal para el día a día.",
    longDesc:
      "Un regalo pensado para acompañar el día a día: dos tazas de cerámica personalizadas con las frases 'Por Siempre' y 'A tu Lado', presentadas junto a una tarjeta dedicatoria 'Conecta desde el Corazón' en una elegante caja de regalo Qué Detalle con acabado en madera. Un gesto sencillo que se usa todos los días — y que cada vez que se usa, recuerda lo que sienten.",
    includes: [
      "Set de 2 tazas de cerámica personalizadas",
      "Tarjeta dedicatoria 'Conecta desde el Corazón'",
      "Caja de regalo Qué Detalle con detalles en madera",
      "Empaque listo para sorprender, sin pasos extra",
    ],
    accent: "champagne",
    category: "Anchetas",
    launch: true,
    image: "/productos/por-siempre-a-tu-lado/principal.jpg",
    gallery: [
      "/productos/por-siempre-a-tu-lado/principal.jpg",
      "/productos/por-siempre-a-tu-lado/detalle-1.jpg",
    ],
  },
  {
    slug: "abrazo-de-peluche",
    tag: "Ramo + peluche",
    emoji: "🧸",
    name: "Abrazo de Peluche",
    price: "$ 165.000 COP",
    desc: "Arreglo de rosas rojas + oso de peluche en caja kraft — el combo tierno favorito para cumpleaños y reconciliaciones.",
    longDesc:
      "La combinación que nunca falla: un arreglo de rosas rojas y eucalipto presentado en caja kraft 'Flower Art', acompañado de un adorable oso de peluche con suéter. Incluye tarjeta para tu mensaje personal — perfecto para cumpleaños, 'te extraño' o simplemente para sacar una sonrisa.",
    includes: [
      "Arreglo de rosas rojas + eucalipto en caja kraft",
      "Oso de peluche de 30cm con suéter",
      "Tarjeta para mensaje personalizado",
      "Listón satinado Qué Detalle",
    ],
    accent: "blush",
    category: "Flores y Arreglos",
    launch: true,
    image: "/productos/abrazo-de-peluche/principal.jpg",
    gallery: [
      "/productos/abrazo-de-peluche/principal.jpg",
      "/productos/abrazo-de-peluche/detalle-1.jpg",
      "/productos/abrazo-de-peluche/detalle-2.jpg",
    ],
  },
  {
    slug: "brindis-y-dulzura",
    tag: "Experiencia premium",
    emoji: "🥂",
    name: "Brindis & Dulzura",
    price: "$ 420.000 COP",
    desc: "Arreglo floral de temporada + champaña Moët & Chandon + Ferrero Rocher — para celebrar a lo grande.",
    longDesc:
      "Nuestra propuesta para las ocasiones que merecen un brindis: un arreglo floral de temporada con rosas y lirios, una botella de champaña Moët & Chandon y una caja de chocolates Ferrero Rocher, todo presentado en una elegante caja redonda con listón. Pensado para aniversarios, propuestas o cualquier celebración que quieras hacer inolvidable.",
    includes: [
      "Arreglo floral de temporada (rosas, lirios, claveles)",
      "Botella de champaña Moët & Chandon",
      "Caja de chocolates Ferrero Rocher (16 piezas)",
      "Caja de presentación redonda + listón y tarjeta Qué Detalle",
    ],
    accent: "champagne",
    category: "Experiencias Premium",
    launch: true,
    image: "/productos/brindis-y-dulzura/principal.jpg",
    gallery: [
      "/productos/brindis-y-dulzura/principal.jpg",
      "/productos/brindis-y-dulzura/detalle-1.jpg",
      "/productos/brindis-y-dulzura/detalle-2.jpg",
    ],
  },
  {
    slug: "cumpleanos-de-lujo",
    tag: "Ancheta grande",
    emoji: "🎂",
    name: "Cumpleaños de Lujo",
    price: "$ 390.000 COP",
    desc: "Caja 'Happy Birthday' con perfume Jimmy Choo, Ferrero Rocher y rosas preservadas — un cumpleaños que se siente especial.",
    longDesc:
      "Una caja negra personalizada con grabado dorado 'Happy Birthday', pensada para hacer sentir especial a quien la reciba: perfume Jimmy Choo Man Blue, una selección de Ferrero Rocher y rosas preservadas de larga duración que decoran el interior. Presentación impecable, lista para sorprender desde que se abre la tapa.",
    includes: [
      "Caja negra personalizada 'Happy Birthday' con grabado dorado",
      "Perfume Jimmy Choo Man Blue (50ml)",
      "Caja de chocolates Ferrero Rocher",
      "Rosas preservadas de larga duración + listón satinado",
    ],
    accent: "blush",
    category: "Anchetas",
    launch: true,
    image: "/productos/cumpleanos-de-lujo/principal.jpg",
    gallery: [
      "/productos/cumpleanos-de-lujo/principal.jpg",
      "/productos/cumpleanos-de-lujo/detalle-1.jpg",
      "/productos/cumpleanos-de-lujo/detalle-2.jpg",
    ],
  },
  {
    slug: "caja-sorpresa-borgona",
    tag: "Ancheta mediana",
    emoji: "🎀",
    name: "Caja Sorpresa Borgoña",
    price: "$ 145.000 COP",
    desc: "Caja de cuero borgoña con grabado en relieve y moño — el lienzo perfecto para una sorpresa a tu medida.",
    longDesc:
      "Una caja de cuero borgoña con grabado en relieve y moño de listón a juego, pensada como un lienzo elegante para tu sorpresa: cuéntanos la ocasión y la persona, y curamos el contenido contigo (joyería pequeña, dulces, una nota escrita a mano). El detalle compacto que causa el impacto más grande.",
    includes: [
      "Caja de cuero borgoña con grabado en relieve",
      "Moño de listón satinado a juego",
      "Contenido personalizable según la ocasión (coordinado contigo por WhatsApp)",
      "Tarjeta dedicatoria escrita a mano",
    ],
    accent: "champagne",
    category: "Anchetas",
    launch: true,
    image: "/productos/caja-sorpresa-borgona/principal.jpg",
    gallery: [
      "/productos/caja-sorpresa-borgona/principal.jpg",
      "/productos/caja-sorpresa-borgona/detalle-1.jpg",
      "/productos/caja-sorpresa-borgona/detalle-2.jpg",
    ],
  },
];

/** Productos disponibles para comprar ya — la línea de lanzamiento */
export const launchProducts = products.filter((p) => p.launch);
/** Productos en camino — generan expectativa sin comprometer inventario */
export const comingSoonProducts = products.filter((p) => !p.launch);

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
