import Reveal from "./Reveal";

const occasions = [
  { name: "Aniversario", desc: "Para celebrar el tiempo que han construido juntos" },
  { name: "Solo porque sí", desc: "El gesto más poderoso no necesita una excusa" },
  { name: "San Valentín", desc: "Una declaración que se siente, no solo se dice" },
  { name: "Reconciliación", desc: "Para los momentos en que las palabras no alcanzan" },
];

export default function Occasions() {
  return (
    <section id="ocasiones" className="bg-cream py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="text-[11px] tracking-luxe uppercase text-gold mb-3">
            Encuentra tu momento
          </p>
          <h2 className="font-display font-light tracking-tight text-4xl sm:text-5xl max-w-xl leading-tight mb-16">
            No buscamos qué regalar. Buscamos qué hacer sentir.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
          {occasions.map((o, i) => (
            <Reveal key={o.name} delay={i * 0.1} className="h-full">
              <a
                href="#colecciones"
                className="group bg-cream p-8 min-h-[220px] flex flex-col justify-between hover:bg-ink transition-colors duration-300"
              >
                <span className="text-[10px] tracking-luxe uppercase text-gold group-hover:text-gold-soft">
                  Ocasión
                </span>
                <div>
                  <h3 className="font-display text-2xl mb-2 group-hover:text-cream transition-colors">
                    {o.name}
                  </h3>
                  <p className="text-sm text-ink/60 group-hover:text-cream/60 transition-colors leading-relaxed">
                    {o.desc}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
