export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-coast via-coast-light to-forest">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <p className="text-sm font-medium uppercase tracking-widest text-sand/80">
          Principado de Asturias
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Недвижимость в Астурии — море, города и горы на одном побережье
        </h1>
        <p className="mt-6 max-w-xl text-lg text-sand/90">
          Коста-Верде, Пикос-де-Эвропа, Овьедо и Хихон: подберём формат под ваш
          бюджет — от квартиры до caserío с видом на Бискайский залив.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#objetos"
            className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-terracotta-dark"
          >
            Смотреть примеры объектов
          </a>
          <a
            href="#contacto"
            className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
          >
            Запросить подбор
          </a>
        </div>
      </div>
    </section>
  );
}
