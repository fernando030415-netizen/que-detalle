import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import CatalogGrid from "@/components/CatalogGrid";
import { products } from "@/lib/products";

export const metadata = {
  title: "Catálogo — Qué Detalle",
  description:
    "Joyería, kits experienciales y regalos de alto valor para parejas. Descubre toda la colección Qué Detalle.",
};

export default function TiendaPage() {
  return (
    <div className="flex flex-col flex-1">
      <NavBar />
      <section className="bg-gradient-to-b from-blush/40 via-pearl to-pearl pt-36 pb-16 px-6 sm:px-10">
        <div className="max-w-6xl mx-auto">
          <p className="text-[12px] tracking-luxe uppercase text-crimson font-medium mb-3">
            ✦ Catálogo completo
          </p>
          <h1 className="font-display text-4xl sm:text-6xl text-burgundy max-w-2xl leading-tight">
            Cada pieza cuenta{" "}
            <span className="italic text-crimson">una historia distinta.</span>
          </h1>
          <p className="text-burgundy/70 leading-relaxed mt-6 max-w-xl">
            Explora joyería, kits experienciales y ediciones de alto valor —
            cada uno conectado al ecosistema Qué Detalle: retos, sorteos y
            momentos para vivir en pareja.
          </p>
          <Link
            href="/#colecciones"
            className="inline-block mt-6 text-sm font-medium text-burgundy border-b-2 border-gold pb-1 hover:text-crimson transition-colors w-max"
          >
            ← Volver al inicio
          </Link>
        </div>
      </section>

      <CatalogGrid products={products} />

      <Footer />
    </div>
  );
}
