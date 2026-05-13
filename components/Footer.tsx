export function Footer() {
  return (
    <footer className="border-t border-sand-dark/40 bg-forest text-sand/90">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold text-sand">
              AsturiasRealty
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-sand/75">
              Подбор недвижимости в Принципаде Астурия: от квартир в Овьедо и
              Хихоне до домов у моря и в горах.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-medium text-sand">Контакт</p>
            <p className="mt-2 text-sand/75">info@asturias-realty.example</p>
            <p className="text-sand/75">+34 000 000 000</p>
          </div>
        </div>
        <p className="mt-10 text-xs text-sand/50">
          © {new Date().getFullYear()} Asturias Realty. Демо-сайт — замените
          контакты и объекты на реальные данные.
        </p>
      </div>
    </footer>
  );
}
