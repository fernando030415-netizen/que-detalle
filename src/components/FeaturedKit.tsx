import Reveal from "./Reveal";

const items = [
  {
    tag: "Kit insignia",
    name: "Kit Complicidad",
    price: "$ 280.000 COP",
    desc: "Joyería de pareja en plata 950, ritual sensorial con velas y acceso al ecosistema Qué Detalle.",
  },
  {
    tag: "Joyería",
    name: "Dúo Coordenadas",
    price: "$ 195.000 COP",
    desc: "Pulseras grabadas con la fecha o el lugar que marcó su historia. Edición numerada.",
  },
  {
    tag: "Alto valor",
    name: "Caja Origen",
    price: "$ 890.000 COP",
    desc: "Curaduría de lujo: joyería, aromas de autor y una experiencia para vivir juntos.",
  },
];

export default function FeaturedKit() {
  return (
    <section id="colecciones" className="bg-ink py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-16 gap-6">
            <div>
              <p className="text-[11px] tracking-luxe uppercase text-gold-soft mb-3">
                Colecciones
              </p>
              <h2 className="font-display font-light tracking-tight text-4xl sm:text-5xl text-cream max-w-xl leading-tight">
                Piezas pensadas para volverse parte de su historia.
              </h2>
            </div>
            <a
              href="#"
              className="text-xs tracking-luxe uppercase text-cream/70 border-b border-cream/30 pb-1 hover:text-gold-soft hover:border-gold-soft transition-colors w-max"
            >
              Ver todo el catálogo →
            </a>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((it, i) => (
            <Reveal key={it.name} delay={i * 0.12} className="h-full">
              <article className="group h-full flex flex-col bg-cream/[0.03] border border-cream/10 rounded-sm overflow-hidden hover:border-gold/50 transition-colors">
                <div className="aspect-[4/5] w-full bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.14),transparent_65%)] flex items-center justify-center">
                  <span className="font-display italic text-cream/30 text-sm">
                    imagen / video del producto
                  </span>
                </div>
                <div className="p-7 flex flex-col gap-3 flex-1">
                  <span className="text-[10px] tracking-luxe uppercase text-gold">
                    {it.tag}
                  </span>
                  <h3 className="font-display text-2xl text-cream">{it.name}</h3>
                  <p className="text-sm text-cream/60 leading-relaxed flex-1">
                    {it.desc}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-display text-lg text-gold-soft">
                      {it.price}
                    </span>
                    <span className="text-xs tracking-luxe uppercase text-cream/50 group-hover:text-cream transition-colors">
                      Regala esto →
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
