const blocks = [
  {
    title: "Климат и природа",
    text: "Мягкая Атлантика без жары юга: зелёные долины, пляжи и треккинг в национальном парке Пикос-де-Эвропа в паре часов езды.",
  },
  {
    title: "Качество жизни",
    text: "Компактные города с культурой и gastronomía (сидр, морепродукты), хорошая медицина и транспорт до Мадрида и Португалии.",
  },
  {
    title: "Рынок",
    text: "По сравнению с Коста-дель-Соль или Барселоной цены мягче; есть спрос на аренду у туристов и digital nomads в прибрежных зонах.",
  },
];

export function WhyAsturias() {
  return (
    <section id="por-que" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">
        Почему именно Астурия
      </h2>
      <p className="mt-4 max-w-2xl text-forest-muted">
        Автономное сообщество на севере Испании — меньше толп, больше
        пейзажей. Удобно для постоянного переезда, сезонного проживания или
        инвестиций в аренду.
      </p>
      <ul className="mt-12 grid gap-8 sm:grid-cols-3">
        {blocks.map((b) => (
          <li
            key={b.title}
            className="rounded-2xl border border-sand-dark/50 bg-white p-6 shadow-sm"
          >
            <h3 className="font-display text-lg font-semibold text-coast">
              {b.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-forest/80">
              {b.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
