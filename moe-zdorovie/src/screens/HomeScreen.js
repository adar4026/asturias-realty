import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { getAlerts, getTests, getActivityDays, saveActivityDay, getMedLog } from '../utils/storage';
import { formatDate, todayStr, alertColor } from '../utils/helpers';
import { REFERENCE_VALUES } from '../data/initialData';

const TEST_LABELS = {
  chol: 'Холестерин',
  ldl: 'LDL',
  hdl: 'HDL',
  trig: 'Триглицериды',
  glucose: 'Глюкоза',
  vitd: 'Витамин D3',
};

export default function HomeScreen() {
  const [alerts, setAlerts] = useState([]);
  const [latestTest, setLatestTest] = useState(null);
  const [todayActivity, setTodayActivity] = useState(null);
  const [medLog, setMedLog] = useState({});
  const [quickModal, setQuickModal] = useState(null);
  const [quickValue, setQuickValue] = useState('');

  const today = todayStr();

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    const [a, tests, days, ml] = await Promise.all([
      getAlerts(),
      getTests(),
      getActivityDays(),
      getMedLog(),
    ]);
    setAlerts(a);
    setLatestTest(tests.length > 0 ? tests[0] : null);
    setTodayActivity(days[today] || { water: 0, steps: 0, bike: 0 });
    setMedLog(ml);
  }

  async function handleQuickSave() {
    const val = parseFloat(quickValue.replace(',', '.'));
    if (isNaN(val)) {
      setQuickModal(null);
      setQuickValue('');
      return;
    }
    const days = await getActivityDays();
    const existing = days[today] || {};
    if (quickModal === 'water') existing.water = (existing.water || 0) + val;
    if (quickModal === 'steps') existing.steps = val;
    if (quickModal === 'bike') existing.bike = val;
    await saveActivityDay(today, existing);
    setTodayActivity(existing);
    setQuickModal(null);
    setQuickValue('');
  }

  const russianDate = () => {
    const d = new Date();
    const months = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
    ];
    const days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    return `${d.getDate()} ${months[d.getMonth()]}, ${days[d.getDay()]}`;
  };

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 32 }}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.greeting}>Привет, Алексей</Text>
        <Text style={s.date}>{russianDate()}</Text>
      </View>

      {/* Alerts */}
      {alerts.length > 0 && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Внимание</Text>
          {alerts.map((alert) => (
            <View key={alert.id} style={[s.alertCard, { borderLeftColor: alertColor(alert.type) }]}>
              <View style={[s.alertDot, { backgroundColor: alertColor(alert.type) }]} />
              <View style={{ flex: 1 }}>
                <Text style={s.alertTitle}>{alert.title}</Text>
                {alert.value && (
                  <Text style={s.alertValue}>
                    {alert.value}
                    {alert.norm ? ` (норма: ${alert.norm})` : ''}
                  </Text>
                )}
                {alert.note && <Text style={s.alertNote}>{alert.note}</Text>}
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Quick input */}
      <View style={s.section}>
        <Text style={s.sectionTitle}>Быстрый ввод</Text>
        <View style={s.quickRow}>
          <TouchableOpacity style={s.quickBtn} onPress={() => { setQuickModal('water'); setQuickValue(''); }}>
            <Text style={s.quickIcon}>💧</Text>
            <Text style={s.quickLabel}>Вода</Text>
            <Text style={s.quickVal}>{(todayActivity?.water || 0).toFixed(1)} л</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.quickBtn} onPress={() => { setQuickModal('steps'); setQuickValue(''); }}>
            <Text style={s.quickIcon}>👟</Text>
            <Text style={s.quickLabel}>Шаги</Text>
            <Text style={s.quickVal}>{(todayActivity?.steps || 0).toLocaleString()}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.quickBtn} onPress={() => { setQuickModal('bike'); setQuickValue(''); }}>
            <Text style={s.quickIcon}>🚴</Text>
            <Text style={s.quickLabel}>Велосипед</Text>
            <Text style={s.quickVal}>{todayActivity?.bike || 0} мин</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Mini test summary */}
      {latestTest && (
        <View style={s.section}>
          <Text style={s.sectionTitle}>Последние анализы</Text>
          <Text style={s.sectionSubtitle}>{formatDate(latestTest.date)}</Text>
          <View style={s.card}>
            {Object.entries(TEST_LABELS).map(([key, label]) => {
              const val = latestTest[key];
              if (val === null || val === undefined) return null;
              const ref = REFERENCE_VALUES[key];
              let color = colors.green;
              if (ref) {
                if (ref.higherIsBetter) {
                  color = val >= ref.goodMin ? colors.green : val >= ref.goodMin * 0.8 ? colors.orange : colors.red;
                } else if (ref.good && ref.warn) {
                  color = val <= ref.good ? colors.green : val <= ref.warn ? colors.orange : colors.red;
                }
              }
              return (
                <View key={key} style={s.testRow}>
                  <Text style={s.testLabel}>{label}</Text>
                  <Text style={[s.testValue, { color }]}>
                    {val} {ref?.unit}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      )}

      {/* Quick input modal */}
      <Modal visible={!!quickModal} transparent animationType="fade">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={s.modalOverlay}>
          <View style={s.modalBox}>
            <Text style={s.modalTitle}>
              {quickModal === 'water' && '💧 Добавить воду (л)'}
              {quickModal === 'steps' && '👟 Шаги'}
              {quickModal === 'bike' && '🚴 Велосипед (мин)'}
            </Text>
            <TextInput
              style={s.modalInput}
              keyboardType="decimal-pad"
              value={quickValue}
              onChangeText={setQuickValue}
              placeholder={quickModal === 'water' ? 'напр. 0.5' : quickModal === 'steps' ? 'напр. 7500' : 'напр. 45'}
              placeholderTextColor={colors.text2}
              autoFocus
            />
            <View style={s.modalBtns}>
              <TouchableOpacity style={s.modalCancel} onPress={() => { setQuickModal(null); setQuickValue(''); }}>
                <Text style={s.modalCancelText}>Отмена</Text>
              </TouchableOpacity>
              <TouchableOpacity style={s.modalSave} onPress={handleQuickSave}>
                <Text style={s.modalSaveText}>Сохранить</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { padding: 20, paddingTop: 16 },
  greeting: { fontSize: 22, fontWeight: '700', color: colors.text },
  date: { fontSize: 14, color: colors.text2, marginTop: 4 },
  section: { marginHorizontal: 16, marginBottom: 20 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: colors.text2, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  sectionSubtitle: { fontSize: 12, color: colors.text2, marginBottom: 8 },
  alertCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
  },
  alertDot: { width: 8, height: 8, borderRadius: 4, marginTop: 5, marginRight: 10 },
  alertTitle: { fontSize: 14, fontWeight: '600', color: colors.text },
  alertValue: { fontSize: 13, color: colors.text2, marginTop: 2 },
  alertNote: { fontSize: 12, color: colors.text2, marginTop: 2, fontStyle: 'italic' },
  quickRow: { flexDirection: 'row', gap: 10 },
  quickBtn: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickIcon: { fontSize: 22 },
  quickLabel: { fontSize: 11, color: colors.text2, marginTop: 4 },
  quickVal: { fontSize: 13, fontWeight: '600', color: colors.blue, marginTop: 2 },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: colors.border },
  testRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: colors.border },
  testLabel: { fontSize: 13, color: colors.text2 },
  testValue: { fontSize: 13, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: colors.surface, borderRadius: 16, padding: 24, width: '80%', borderWidth: 1, borderColor: colors.border },
  modalTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 16 },
  modalInput: {
    backgroundColor: colors.bg,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 18,
    padding: 12,
    marginBottom: 16,
  },
  modalBtns: { flexDirection: 'row', gap: 10 },
  modalCancel: { flex: 1, padding: 12, alignItems: 'center', borderRadius: 10, borderWidth: 1, borderColor: colors.border },
  modalCancelText: { color: colors.text2, fontWeight: '600' },
  modalSave: { flex: 1, padding: 12, alignItems: 'center', borderRadius: 10, backgroundColor: colors.blue },
  modalSaveText: { color: colors.bg, fontWeight: '700' },
});
