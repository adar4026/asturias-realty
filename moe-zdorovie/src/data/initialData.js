export const INITIAL_ALERTS = [
  {
    id: '1',
    type: 'danger',
    title: 'LDL холестерин повышен',
    value: '167 mg/dl',
    norm: '<116',
  },
  {
    id: '2',
    type: 'warning',
    title: 'Витамин D3 недостаток',
    value: '23.8 ng/mL',
    norm: '30-100',
  },
  {
    id: '3',
    type: 'warning',
    title: 'Белок в моче',
    value: '25 mg/dL',
    note: 'Повторить анализ мочи',
  },
  {
    id: '4',
    type: 'info',
    title: 'Анализы крови',
    note: 'Повторить в сентябре 2026 натощак',
  },
];

export const INITIAL_TESTS = [
  {
    id: '1',
    date: '2025-07-07',
    chol: 238,
    ldl: 170,
    hdl: 49,
    trig: 96,
    glucose: 96,
    vitd: 22.2,
    psa: 1.19,
    hgb: 13.7,
    hct: 39.9,
    note: '',
  },
  {
    id: '2',
    date: '2026-01-21',
    chol: 246,
    ldl: 155,
    hdl: 40,
    trig: 257,
    glucose: 92,
    vitd: 32,
    psa: null,
    hgb: 14.8,
    hct: 42.9,
    note: '',
  },
  {
    id: '3',
    date: '2026-06-11',
    chol: 247,
    ldl: 167,
    hdl: 45,
    trig: 174,
    glucose: 99,
    hba1c: 5.69,
    vitd: 23.8,
    tsh: 2.82,
    psa: 1.25,
    hgb: 14.6,
    hct: 43.1,
    note: 'Сдано не натощак (~6ч после еды)',
  },
];

export const REFERENCE_VALUES = {
  chol: { good: 200, warn: 239, unit: 'mg/dl', label: 'Холестерин общий' },
  ldl: { good: 116, warn: 160, unit: 'mg/dl', label: 'LDL холестерин' },
  hdl: { goodMin: 50, unit: 'mg/dl', higherIsBetter: true, label: 'HDL холестерин' },
  trig: { good: 200, warn: 300, unit: 'mg/dl', label: 'Триглицериды' },
  glucose: { good: 110, warn: 125, unit: 'mg/dl', label: 'Глюкоза' },
  hba1c: { good: 5.7, warn: 6.4, unit: '%', label: 'HbA1c' },
  vitd: { goodMin: 30, unit: 'ng/mL', higherIsBetter: true, label: 'Витамин D3' },
  tsh: { goodMin: 0.27, good: 4.2, unit: 'mUI/L', label: 'ТТГ' },
  psa: { good: 4.0, unit: 'ng/ml', label: 'PSA' },
  hgb: { goodMin: 13, good: 18, unit: 'g/dl', label: 'Гемоглобин' },
  hct: { goodMin: 42, good: 52, unit: '%', label: 'Гематокрит' },
};

export const INITIAL_MEDS = [
  {
    id: '1',
    name: 'Atorvastatina STADA 10 мг',
    icon: '💊',
    dose: '1 таблетка в день',
    purpose: 'Снижение холестерина LDL',
    start: '2026-06-17',
    end: '2026-09-17',
    reminder_time: '21:00',
    active: true,
    frequency: 'daily',
  },
  {
    id: '2',
    name: 'Hidroferol',
    icon: '☀️',
    dose: '1 таблетка раз в 15 дней',
    purpose: 'Витамин D',
    start: '2025-08-18',
    active: true,
    frequency: 'every15days',
  },
];

export const INITIAL_VISITS = [
  {
    id: '1',
    date: '2026-06-11',
    doctor: 'Dra. Burgos · Пластический хирург',
    desc: 'Ревизия лба. Рубец отличный, выписан.',
    status: 'done',
  },
  {
    id: '2',
    date: '2026-05-14',
    doctor: 'Paulino Avilés García · Проктолог',
    desc: 'Геморроидальный тромбоз. Сняты швы.',
    status: 'done',
  },
  {
    id: '3',
    date: '2026-05-05',
    doctor: 'Dra. La Jara Nuñez · Пластическая хирургия',
    desc: 'Удаление липомы под местной анестезией.',
    status: 'done',
  },
  {
    id: '4',
    date: '2026-03-04',
    doctor: 'Уролог',
    desc: 'Микролитиаз почек. Пить больше воды.',
    status: 'done',
  },
  {
    id: '5',
    date: '2026-01-27',
    doctor: 'Кардиолог · Стресс-тест (Ergometria)',
    desc: 'Тест на беговой дорожке — норма.',
    status: 'done',
  },
  {
    id: '6',
    date: '2026-01-22',
    doctor: 'КТ брюшной полости · Dra. Mesa Álvarez',
    desc: 'Двойная почечная артерия, микролитиаз, сужение левой почечной вены.',
    status: 'done',
  },
  {
    id: '7',
    date: '2025-09-15',
    doctor: 'Кардиолог · УЗИ сердца (Эхо)',
    desc: 'Без значимых находок.',
    status: 'done',
  },
  {
    id: '8',
    date: '2025-09-12',
    doctor: 'Стоматолог · Сергей Васатюк',
    desc: '3 зуба, 255€. Зуб мудрости — позже.',
    status: 'done',
  },
  {
    id: '9',
    date: '2025-09-02',
    doctor: 'УЗИ сосудов шеи',
    desc: 'Сонные и позвоночные артерии — норма.',
    status: 'done',
  },
  {
    id: '10',
    date: '2025-08-18',
    doctor: 'Cirugía vascular · УЗИ вен ног',
    desc: 'Норма. Назначен Hidroferol.',
    status: 'done',
  },
  {
    id: '11',
    date: '2025-08-13',
    doctor: 'Кардиолог · ЭКГ',
    desc: 'Всё хорошо.',
    status: 'done',
  },
];

export const INITIAL_CLOSED_CASES = [
  {
    id: '1',
    title: 'Липома лба',
    status: 'closed',
    timeline: [
      { date: '2026-02-19', event: 'УЗИ: выявлена липома 13×3 мм' },
      { date: '2026-05-05', event: 'Операция: удаление под местной анестезией' },
      { date: '2026-05-10', event: 'Гистология: доброкачественная' },
      { date: '2026-05-14', event: 'Сняты швы' },
      { date: '2026-06-11', event: 'Контроль: рубец отличный, выписан' },
    ],
  },
  {
    id: '2',
    title: 'Геморроидальный тромбоз',
    status: 'closed',
    timeline: [
      { date: '2026-05-14', event: 'Диагностирован, лечения не требует' },
      { date: '2026-06-09', event: 'Рассосался сам (через ~26 дней)' },
    ],
  },
];

export const INITIAL_ORGANS = [
  { id: '1', organ: 'Сердце (ЭКГ, УЗИ, стресс-тест)', status: 'ok', date: '2025-09-15' },
  { id: '2', organ: 'Сосуды шеи', status: 'ok', date: '2025-09-02' },
  { id: '3', organ: 'Вены ног', status: 'ok', date: '2025-08-18' },
  { id: '4', organ: 'Печень', status: 'ok', date: '2026-01-22' },
  { id: '5', organ: 'Простата (PSA 1.25)', status: 'ok', date: '2026-06-11' },
  { id: '6', organ: 'Правая почка (микролитиаз)', status: 'warn', date: '2026-01-22' },
  { id: '7', organ: 'Левая почечная вена (сужение)', status: 'warn', date: '2026-01-22' },
];

export const DEFAULT_GOALS = {
  bike_minutes: 45,
  steps: 8000,
  water_liters: 2.3,
  plank_seconds: 60,
};
