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
  category: "Kits experienciales" | "Joyería" | "Alto valor";
  /** true = disponible para comprar ya; false = "Próximamente" (genera expectativa sin comprometer inventario) */
  launch: boolean;
  /**
   * Ruta de la foto principal del producto, relativa a /public.
   * Ejemplo: "/productos/kit-complicidad/principal.jpg"
   * Si está vacío o el archivo no existe, la tienda muestra el emoji animado como respaldo —
   * así puedes ir agregando fotos de a poco sin romper nada.
   */
  image?: string;
  /** Fotos adicionales para la galería de la página de detalle (opcional). */
  gallery?: string[];
};

export const products: Product[] = [
  {
    slug: "kit-complicidad",
    tag: "Kit insignia",
    emoji: "🎁",
    name: "Kit Complicidad",
    price: "$ 280.000 COP",
    desc: "Joyería de pareja, ritual sensorial con velas y acceso a retos y sorteos del ecosistema Qué Detalle.",
    longDesc:
      "El kit que da inicio a la experiencia Qué Detalle: una caja curada para abrir juntos, vivir un ritual sensorial y desbloquear el acceso a la app donde la historia de la pareja sigue creciendo semana a semana.",
    includes: [
      "Set de joyería de pareja (2 piezas)",
      "Velas aromáticas de autor + fósforos de edición especial",
      "Tarjetas de ritual para vivir la primera noche juntos",
      "Código de activación para la app — retos y sorteos",
    ],
    accent: "blush",
    category: "Kits experienciales",
    launch: true,
    image: "/productos/kit-complicidad/principal.jpg",
    gallery: [
      "/productos/kit-complicidad/principal.jpg",
      "/productos/kit-complicidad/detalle-1.jpg",
      "/productos/kit-complicidad/detalle-2.jpg",
    ],
  },
  {
    slug: "duo-coordenadas",
    tag: "Joyería",
    emoji: "💞",
    name: "Dúo Coordenadas",
    price: "$ 195.000 COP",
    desc: "Pulseras grabadas con la fecha o el lugar que marcó su historia. Edición numerada.",
    longDesc:
      "Dos pulseras grabadas a mano con las coordenadas, fecha o palabra que eligieron para contar su historia. Cada set viene numerado y acompañado de una tarjeta con el significado de su grabado.",
    includes: [
      "2 pulseras en acero bañado en oro o plata",
      "Grabado personalizado (fecha, lugar o palabra)",
      "Estuche de presentación numerado",
      "Tarjeta con la historia de tu grabado",
    ],
    accent: "champagne",
    category: "Joyería",
    launch: true,
    image: "/productos/duo-coordenadas/principal.jpg",
    gallery: [
      "/productos/duo-coordenadas/principal.jpg",
      "/productos/duo-coordenadas/detalle-1.jpg",
      "/productos/duo-coordenadas/detalle-2.jpg",
    ],
  },
  {
    slug: "caja-origen",
    tag: "Alto valor",
    emoji: "🌟",
    name: "Caja Origen",
    price: "$ 890.000 COP",
    desc: "Curaduría de lujo: joyería, aromas de autor y una experiencia para vivir juntos.",
    longDesc:
      "Nuestra colección de mayor valor: una curaduría de joyería fina, aromas de autor y una experiencia premium diseñada para ocasiones que merecen ser inolvidables — aniversarios, compromisos, celebraciones que marcan un antes y un después.",
    includes: [
      "Set de joyería fina en plata 925 o chapado en oro 18k",
      "Perfume / aroma de autor edición limitada",
      "Experiencia premium para vivir en pareja (cena, viaje corto o spa, según ciudad)",
      "Acceso VIP al ecosistema — sorteos exclusivos de alto valor",
    ],
    accent: "blush",
    category: "Alto valor",
    launch: true,
    image: "/productos/caja-origen/principal.jpg",
    gallery: [
      "/productos/caja-origen/principal.jpg",
      "/productos/caja-origen/detalle-1.jpg",
      "/productos/caja-origen/detalle-2.jpg",
    ],
  },
  {
    slug: "ritual-de-la-carta",
    tag: "Kit experiencial",
    emoji: "📖",
    name: "Ritual de la Carta",
    price: "$ 145.000 COP",
    desc: "Un set para escribirse, leerse en voz alta y guardar como tesoro — el ritual favorito de nuestras parejas.",
    longDesc:
      "Inspirado en una de las experiencias más queridas por nuestra comunidad: un set de papelería fina, sellos de cera y guía de ritual para que cada uno escriba una carta y la lean juntos esa misma noche. Al final, ambas cartas se guardan en un cofre para abrir en su próximo aniversario.",
    includes: [
      "Set de papelería fina + sobres con sello de cera",
      "Guía de ritual paso a paso",
      "Cofre de madera para guardar las cartas",
      "Recordatorio en la app para su próximo aniversario",
    ],
    accent: "champagne",
    category: "Kits experienciales",
    launch: false,
  },
  {
    slug: "anillos-promesa-aurora",
    tag: "Joyería",
    emoji: "💍",
    name: "Anillos Promesa Aurora",
    price: "$ 420.000 COP",
    desc: "Set de anillos en plata 925 con grabado interior — para promesas que no necesitan grandes anuncios.",
    longDesc:
      "Un set de dos anillos en plata 925 con baño opcional en oro rosa, pensado para quienes quieren sellar una promesa sin esperar una fecha especial. Cada anillo se graba por dentro con la frase, fecha o iniciales que elijan.",
    includes: [
      "2 anillos en plata 925 (baño en oro rosa opcional)",
      "Grabado interior personalizado",
      "Estuche de presentación en terciopelo",
      "Certificado de autenticidad",
    ],
    accent: "blush",
    category: "Joyería",
    launch: false,
  },
  {
    slug: "noche-de-aromas",
    tag: "Experiencia sensorial",
    emoji: "🕯️",
    name: "Noche de Aromas",
    price: "$ 165.000 COP",
    desc: "Set de aromaterapia y velas para crear un ritual sensorial en casa, con guía incluida.",
    longDesc:
      "Una experiencia sensorial completa para transformar una noche cualquiera en un momento memorable: velas de cera de soya, aceites esenciales de autor y una guía con tres rituales para vivir en pareja, desde una cena tranquila hasta una sesión de masajes.",
    includes: [
      "3 velas de cera de soya con aromas de autor",
      "Set de aceites esenciales para masaje",
      "Guía con 3 rituales para vivir en pareja",
      "Playlist exclusiva en la app",
    ],
    accent: "champagne",
    category: "Kits experienciales",
    launch: false,
  },
];

/** Productos disponibles para comprar ya — la línea de lanzamiento */
export const launchProducts = products.filter((p) => p.launch);
/** Productos en camino — generan expectativa sin comprometer inventario */
export const comingSoonProducts = products.filter((p) => !p.launch);

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
