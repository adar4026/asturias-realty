import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  INITIAL_ALERTS,
  INITIAL_TESTS,
  INITIAL_MEDS,
  INITIAL_VISITS,
  INITIAL_CLOSED_CASES,
  INITIAL_ORGANS,
  DEFAULT_GOALS,
} from '../data/initialData';

const KEYS = {
  ALERTS: 'health_alerts',
  VISITS: 'health_visits',
  MEDS: 'health_meds',
  TESTS: 'health_tests',
  ACTIVITY: 'activity_days',
  GOALS: 'activity_goals',
  MED_LOG: 'med_log',
  CLOSED_CASES: 'health_closed_cases',
  ORGANS: 'health_organs',
  INITIALIZED: 'app_initialized',
};

export async function initializeData() {
  const initialized = await AsyncStorage.getItem(KEYS.INITIALIZED);
  if (initialized) return;

  await AsyncStorage.multiSet([
    [KEYS.ALERTS, JSON.stringify(INITIAL_ALERTS)],
    [KEYS.TESTS, JSON.stringify(INITIAL_TESTS)],
    [KEYS.MEDS, JSON.stringify(INITIAL_MEDS)],
    [KEYS.VISITS, JSON.stringify(INITIAL_VISITS)],
    [KEYS.CLOSED_CASES, JSON.stringify(INITIAL_CLOSED_CASES)],
    [KEYS.ORGANS, JSON.stringify(INITIAL_ORGANS)],
    [KEYS.GOALS, JSON.stringify(DEFAULT_GOALS)],
    [KEYS.ACTIVITY, JSON.stringify({})],
    [KEYS.MED_LOG, JSON.stringify({})],
    [KEYS.INITIALIZED, 'true'],
  ]);
}

export async function getAlerts() {
  const data = await AsyncStorage.getItem(KEYS.ALERTS);
  return data ? JSON.parse(data) : INITIAL_ALERTS;
}

export async function getTests() {
  const data = await AsyncStorage.getItem(KEYS.TESTS);
  return data ? JSON.parse(data) : INITIAL_TESTS;
}

export async function saveTest(test) {
  const tests = await getTests();
  const newTest = { ...test, id: Date.now().toString() };
  const updated = [newTest, ...tests].sort((a, b) => new Date(b.date) - new Date(a.date));
  await AsyncStorage.setItem(KEYS.TESTS, JSON.stringify(updated));
  return updated;
}

export async function getMeds() {
  const data = await AsyncStorage.getItem(KEYS.MEDS);
  return data ? JSON.parse(data) : INITIAL_MEDS;
}

export async function saveMed(med) {
  const meds = await getMeds();
  const newMed = { ...med, id: Date.now().toString() };
  await AsyncStorage.setItem(KEYS.MEDS, JSON.stringify([...meds, newMed]));
  return [...meds, newMed];
}

export async function getMedLog() {
  const data = await AsyncStorage.getItem(KEYS.MED_LOG);
  return data ? JSON.parse(data) : {};
}

export async function toggleMedLog(date, medName) {
  const log = await getMedLog();
  const dayLog = log[date] || [];
  const exists = dayLog.includes(medName);
  log[date] = exists ? dayLog.filter((n) => n !== medName) : [...dayLog, medName];
  await AsyncStorage.setItem(KEYS.MED_LOG, JSON.stringify(log));
  return log;
}

export async function getActivityDays() {
  const data = await AsyncStorage.getItem(KEYS.ACTIVITY);
  return data ? JSON.parse(data) : {};
}

export async function saveActivityDay(date, dayData) {
  const days = await getActivityDays();
  days[date] = dayData;
  await AsyncStorage.setItem(KEYS.ACTIVITY, JSON.stringify(days));
  return days;
}

export async function getGoals() {
  const data = await AsyncStorage.getItem(KEYS.GOALS);
  return data ? JSON.parse(data) : DEFAULT_GOALS;
}

export async function saveGoals(goals) {
  await AsyncStorage.setItem(KEYS.GOALS, JSON.stringify(goals));
}

export async function getVisits() {
  const data = await AsyncStorage.getItem(KEYS.VISITS);
  return data ? JSON.parse(data) : INITIAL_VISITS;
}

export async function saveVisit(visit) {
  const visits = await getVisits();
  const newVisit = { ...visit, id: Date.now().toString() };
  const updated = [newVisit, ...visits].sort((a, b) => new Date(b.date) - new Date(a.date));
  await AsyncStorage.setItem(KEYS.VISITS, JSON.stringify(updated));
  return updated;
}

export async function getClosedCases() {
  const data = await AsyncStorage.getItem(KEYS.CLOSED_CASES);
  return data ? JSON.parse(data) : INITIAL_CLOSED_CASES;
}

export async function getOrgans() {
  const data = await AsyncStorage.getItem(KEYS.ORGANS);
  return data ? JSON.parse(data) : INITIAL_ORGANS;
}
