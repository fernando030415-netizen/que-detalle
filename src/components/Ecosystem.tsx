import Reveal from "./Reveal";

const pillars = [
  {
    n: "01",
    title: "El kit físico",
    desc: "Cada caja trae un código único que activa tu acceso al ecosistema digital de la marca.",
  },
  {
    n: "02",
    title: "Retos de conexión",
    desc: "Activaciones semanales para vivir en pareja — sencillas, sensoriales, memorables.",
  },
  {
    n: "03",
    title: "Sorteos exclusivos",
    desc: "Solo quienes tienen un kit activo participan por experiencias y joyería de edición limitada.",
  },
  {
    n: "04",
    title: "Tienda dentro de la app",
    desc: "Acceso anticipado, precios preferenciales y la función «regalo sorpresa».",
  },
];

export default function Ecosystem() {
  return (
    <section id="ecosistema" className="bg-cream py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="text-[11px] tracking-luxe uppercase text-gold mb-3">
            El ecosistema Qué Detalle
          </p>
          <h2 className="font-display font-light tracking-tight text-4xl sm:text-5xl leading-tight mb-6">
            Un regalo que sigue dando, mucho después de abrirse.
          </h2>
          <p className="text-ink/70 leading-relaxed mb-8 max-w-md">
            Ninguna otra marca conecta un objeto físico con una experiencia
            digital diseñada para fortalecer la relación de quienes lo reciben.
            Esa es nuestra promesa: el regalo es solo el comienzo.
          </p>
          <a
            href="#"
            className="inline-block text-xs tracking-luxe uppercase bg-ink text-cream rounded-full px-8 py-4 hover:bg-gold hover:text-ink transition-colors"
          >
            Conoce cómo funciona la app
          </a>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-px bg-line">
          {pillars.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1} className="h-full">
              <div className="bg-cream p-7 h-full flex flex-col gap-3">
                <span className="font-display italic text-2xl text-gold">{p.n}</span>
                <h3 className="font-display text-xl">{p.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
