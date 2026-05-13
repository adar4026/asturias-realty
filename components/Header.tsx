import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-sand-dark/40 bg-[#f6f3ee]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-forest">
          Asturias<span className="text-terracotta">Realty</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-forest/80 sm:flex">
          <a href="#zonas" className="transition hover:text-terracotta">
            Районы
          </a>
          <a href="#objetos" className="transition hover:text-terracotta">
            Объекты
          </a>
          <a href="#por-que" className="transition hover:text-terracotta">
            Почему Астурия
          </a>
        </nav>
        <a
          href="#contacto"
          className="rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-terracotta-dark"
        >
          Связаться
        </a>
      </div>
    </header>
  );
}
