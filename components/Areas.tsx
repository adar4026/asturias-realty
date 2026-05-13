const areas = [
  {
    name: "Gijón / Xixón",
    tag: "Побережье",
    desc: "Крупный приморский город: пляжи San Lorenzo, услуги, аренда и вторичка.",
  },
  {
    name: "Oviedo / Uviéu",
    tag: "Столица",
    desc: "Исторический центр, университет, спрос на долгую аренду и семейное жильё.",
  },
  {
    name: "Llanes y oriente",
    tag: "Коста",
    desc: "Известные пляжи и скалы — туризм, chalets, квартиры с видом на море.",
  },
  {
    name: "Picos & interior",
    tag: "Горы",
    desc: "Сельские дома, caseríos, участки — тишина и туристы, любящие треккинг.",
  },
];

export function Areas() {
  return (
    <section
      id="zonas"
      className="border-y border-sand-dark/40 bg-sand/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">
          Куда смотреть на карте
        </h2>
        <p className="mt-4 max-w-2xl text-forest-muted">
          Астурия небольшая, но контрасты сильные: выберите зону под стиль
          жизни — город, курорт или деревню.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {areas.map((a) => (
            <article
              key={a.name}
              className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-sand-dark/30 transition hover:ring-terracotta/40"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-terracotta">
                {a.tag}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-coast group-hover:text-terracotta-dark">
                {a.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-forest/80">
                {a.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
