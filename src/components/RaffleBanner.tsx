import Reveal from "./Reveal";

export default function RaffleBanner() {
  return (
    <section className="bg-ink border-y border-cream/10 py-12 px-6 sm:px-10">
      <Reveal className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <p className="text-[10px] tracking-luxe uppercase text-gold-soft mb-2">
              Sorteo activo · Solo para miembros del ecosistema
            </p>
            <h3 className="font-display font-light tracking-tight text-2xl sm:text-3xl text-cream">
              Cena para dos + Kit Edición Especial
            </h3>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-center">
              <p className="font-display text-3xl text-gold-soft">847</p>
              <p className="text-[10px] tracking-luxe uppercase text-cream/50">parejas participando</p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl text-gold-soft">12</p>
              <p className="text-[10px] tracking-luxe uppercase text-cream/50">días restantes</p>
            </div>
            <a
              href="#colecciones"
              className="text-xs tracking-luxe uppercase border border-cream/30 rounded-full px-6 py-3 text-cream hover:bg-cream hover:text-ink transition-colors"
            >
              Participar
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
