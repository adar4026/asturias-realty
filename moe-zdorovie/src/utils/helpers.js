import { colors } from '../theme/colors';
import { REFERENCE_VALUES } from '../data/initialData';

export function getValueColor(key, value) {
  if (value === null || value === undefined) return colors.text2;
  const ref = REFERENCE_VALUES[key];
  if (!ref) return colors.text;

  if (ref.higherIsBetter) {
    if (value >= ref.goodMin) return colors.green;
    if (value >= ref.goodMin * 0.8) return colors.orange;
    return colors.red;
  }

  if (ref.goodMin !== undefined && ref.good !== undefined) {
    if (value >= ref.goodMin && value <= ref.good) return colors.green;
    return colors.red;
  }

  if (ref.good !== undefined && ref.warn !== undefined) {
    if (value <= ref.good) return colors.green;
    if (value <= ref.warn) return colors.orange;
    return colors.red;
  }

  if (ref.good !== undefined) {
    return value <= ref.good ? colors.green : colors.red;
  }

  return colors.text;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  return `${parseInt(d)} ${months[parseInt(m) - 1]} ${y}`;
}

export function todayStr() {
  return new Date().toISOString().split('T')[0];
}

export function alertColor(type) {
  switch (type) {
    case 'danger': return colors.red;
    case 'warning': return colors.orange;
    case 'info': return colors.blue;
    default: return colors.text2;
  }
}

export function calcStreak(activityDays) {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const day = activityDays[key];
    if (day && (day.bike > 0 || day.steps > 0 || (day.plank && day.plank.length > 0))) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function getWeekDays() {
  const days = [];
  const today = new Date();
  const labels = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      key: d.toISOString().split('T')[0],
      label: labels[d.getDay()],
    });
  }
  return days;
}

export function nextHidroferolDose(startDate) {
  const start = new Date(startDate);
  const today = new Date();
  const diffDays = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  const cycleDay = diffDays % 15;
  const daysLeft = 15 - cycleDay;
  const nextDate = new Date(today);
  nextDate.setDate(today.getDate() + daysLeft);
  return nextDate.toISOString().split('T')[0];
}
