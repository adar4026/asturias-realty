const demo = [
  {
    title: "Ático con terraza — Gijón",
    meta: "3 dorm. · vistas al mar · ~95 m²",
    price: "от 285 000 €",
    badge: "Пример",
  },
  {
    title: "Casa de piedra — valle cerca Picos",
    meta: "Reforma parcial · parcela 800 m²",
    price: "от 175 000 €",
    badge: "Пример",
  },
  {
    title: "Piso céntrico — Oviedo",
    meta: "2 dorm. · 2º planta · ascensor",
    price: "от 198 000 €",
    badge: "Пример",
  },
];

export function Listings() {
  return (
    <section id="objetos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">
            Примеры форматов
          </h2>
          <p className="mt-4 max-w-xl text-forest-muted">
            Ниже — заглушки для вёрстки. Подключите CRM, Idealista API или
            собственную базу, когда будут реальные объекты.
          </p>
        </div>
      </div>
      <ul className="mt-12 grid gap-6 lg:grid-cols-3">
        {demo.map((item) => (
          <li
            key={item.title}
            className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-sand-dark/30"
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-forest/20 via-coast/15 to-terracotta/20" />
            <div className="flex flex-1 flex-col p-5">
              <span className="w-fit rounded-full bg-sand px-2 py-0.5 text-xs font-medium text-forest/70">
                {item.badge}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-coast">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-forest/70">{item.meta}</p>
              <p className="mt-auto pt-4 font-display text-xl font-semibold text-terracotta">
                {item.price}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
