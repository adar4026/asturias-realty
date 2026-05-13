"use client";

export function CTA() {
  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28"
    >
      <div className="overflow-hidden rounded-3xl bg-forest px-6 py-12 sm:px-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-semibold text-sand sm:text-3xl">
            Расскажите, что ищете
          </h2>
          <p className="mt-4 text-sand/80">
            Бюджет, сроки, город или побережье — подготовим короткий список
            объектов и юридические шаги для покупки в Испании.
          </p>
          <form
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
            action="#"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="email" className="sr-only">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="Ваш email"
              className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-sand/50 outline-none ring-terracotta focus:ring-2 sm:max-w-xs"
            />
            <button
              type="submit"
              className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white transition hover:bg-terracotta-dark"
            >
              Отправить
            </button>
          </form>
          <p className="mt-4 text-xs text-sand/50">
            Форма демонстрационная — подключите серверный обработчик или
            сервис рассылки.
          </p>
        </div>
      </div>
    </section>
  );
}
