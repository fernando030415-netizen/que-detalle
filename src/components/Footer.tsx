export default function Footer() {
  return (
    <footer className="bg-ink pt-20 pb-10 px-6 sm:px-10 text-cream">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl tracking-luxe uppercase mb-4">Qué Detalle</p>
            <p className="text-sm text-cream/60 leading-relaxed max-w-sm">
              Kits experienciales, joyería y regalos de alto valor para parejas
              que quieren convertir lo cotidiano en algo memorable. Hecho en Colombia,
              pensado para el mundo.
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-luxe uppercase text-gold-soft mb-4">Explora</p>
            <ul className="space-y-3 text-sm text-cream/70">
              <li><a href="#ocasiones" className="hover:text-cream">Ocasiones</a></li>
              <li><a href="#colecciones" className="hover:text-cream">Colecciones</a></li>
              <li><a href="#ecosistema" className="hover:text-cream">El Kit + App</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] tracking-luxe uppercase text-gold-soft mb-4">Síguenos</p>
            <ul className="space-y-3 text-sm text-cream/70">
              <li><a href="#" className="hover:text-cream">Instagram</a></li>
              <li><a href="#" className="hover:text-cream">TikTok</a></li>
              <li><a href="#" className="hover:text-cream">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-luxe uppercase text-cream/40">
          <span>© {new Date().getFullYear()} Qué Detalle — Bogotá, Colombia</span>
          <span>La experiencia de regalar</span>
        </div>
      </div>
    </footer>
  );
}
