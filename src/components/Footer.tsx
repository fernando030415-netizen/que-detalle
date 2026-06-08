export default function Footer() {
  return (
    <footer className="bg-burgundy pt-20 pb-10 px-6 sm:px-10 text-pearl">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl mb-4 flex items-center gap-2">
              <img
                src="/brand/logo.png"
                alt="Qué Detalle"
                className="h-7 w-7 object-contain invert"
              />
              Qué Detalle
            </p>
            <p className="text-sm text-pearl/60 leading-relaxed max-w-sm">
              Anchetas, flores y regalos de alto valor — más una app que
              ayuda a las parejas a comunicarse mejor y a convertir lo
              cotidiano en algo memorable. Hecho en Colombia, con mucho
              corazón.
            </p>
          </div>
          <div>
            <p className="text-[11px] tracking-luxe uppercase text-gold mb-4">Explora</p>
            <ul className="space-y-3 text-sm text-pearl/70">
              <li><a href="#caja-de-herramientas" className="hover:text-pearl">Crecer juntos</a></li>
              <li><a href="#colecciones" className="hover:text-pearl">Colecciones</a></li>
              <li><a href="#parejas" className="hover:text-pearl">Parejas reales</a></li>
              <li><a href="#ecosistema" className="hover:text-pearl">La app</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] tracking-luxe uppercase text-gold mb-4">Síguenos</p>
            <ul className="space-y-3 text-sm text-pearl/70">
              <li><a href="#" className="hover:text-pearl">Instagram</a></li>
              <li><a href="#" className="hover:text-pearl">TikTok</a></li>
              <li><a href="#" className="hover:text-pearl">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-pearl/15 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-luxe uppercase text-pearl/40">
          <span>© {new Date().getFullYear()} Qué Detalle — Bogotá, Colombia</span>
          <span>La experiencia de regalar</span>
        </div>
      </div>
    </footer>
  );
}
