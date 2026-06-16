import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Switch,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { getMeds, getMedLog, toggleMedLog, saveMed } from '../utils/storage';
import { todayStr, formatDate, nextHidroferolDose } from '../utils/helpers';

export default function MedsScreen() {
  const [meds, setMeds] = useState([]);
  const [medLog, setMedLog] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', dose: '', purpose: '', start: '', reminder_time: '', frequency: 'daily', icon: '💊' });
  const today = todayStr();

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    const [m, ml] = await Promise.all([getMeds(), getMedLog()]);
    setMeds(m.filter((med) => med.active));
    setMedLog(ml);
  }

  async function handleToggle(medName) {
    const updated = await toggleMedLog(today, medName);
    setMedLog(updated);
  }

  async function handleAddMed() {
    if (!form.name || !form.dose) {
      Alert.alert('Ошибка', 'Укажите название и дозу');
      return;
    }
    const updated = await saveMed({ ...form, active: true, start: form.start || today });
    setMeds(updated.filter((m) => m.active));
    setShowForm(false);
    setForm({ name: '', dose: '', purpose: '', start: '', reminder_time: '', frequency: 'daily', icon: '💊' });
  }

  const todayLog = medLog[today] || [];

  function getNextDose(med) {
    if (med.frequency === 'every15days' && med.start) {
      return formatDate(nextHidroferolDose(med.start));
    }
    return null;
  }

  function getDaysLeft(med) {
    if (!med.end) return null;
    const end = new Date(med.end);
    const now = new Date();
    const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    return diff;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={s.header}>
          <Text style={s.screenTitle}>Лекарства</Text>
          <Text style={s.todayLabel}>{formatDate(today)}</Text>
        </View>

        {/* Today's intake */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Сегодня</Text>
          {meds.map((med) => {
            const taken = todayLog.includes(med.name);
            const daysLeft = getDaysLeft(med);
            const nextDose = getNextDose(med);
            const isDue = med.frequency === 'daily' || (med.frequency === 'every15days' && nextHidroferolDose(med.start) === today);

            return (
              <View key={med.id} style={[s.medCard, taken && s.medCardTaken]}>
                <View style={s.medCardTop}>
                  <View style={s.medIcon}>
                    <Text style={{ fontSize: 22 }}>{med.icon}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.medName, taken && s.medNameTaken]}>{med.name}</Text>
                    <Text style={s.medDose}>{med.dose}</Text>
                    {med.purpose ? <Text style={s.medPurpose}>{med.purpose}</Text> : null}
                  </View>
                  <Switch
                    value={taken}
                    onValueChange={() => handleToggle(med.name)}
                    trackColor={{ false: colors.border, true: colors.green + '66' }}
                    thumbColor={taken ? colors.green : colors.text2}
                    ios_backgroundColor={colors.border}
                  />
                </View>
                <View style={s.medMeta}>
                  {med.reminder_time ? (
                    <View style={s.metaBadge}>
                      <Text style={s.metaBadgeText}>🔔 {med.reminder_time}</Text>
                    </View>
                  ) : null}
                  {daysLeft !== null && (
                    <View style={[s.metaBadge, daysLeft < 14 && { borderColor: colors.orange }]}>
                      <Text style={[s.metaBadgeText, daysLeft < 14 && { color: colors.orange }]}>
                        {daysLeft > 0 ? `${daysLeft} дн. осталось` : 'Курс завершён'}
                      </Text>
                    </View>
                  )}
                  {nextDose && (
                    <View style={s.metaBadge}>
                      <Text style={s.metaBadgeText}>Следующий: {nextDose}</Text>
                    </View>
                  )}
                </View>
                {taken && (
                  <View style={s.takenBadge}>
                    <Text style={s.takenBadgeText}>✓ Принято сегодня</Text>
                  </View>
                )}
              </View>
            );
          })}
          {meds.length === 0 && (
            <Text style={s.emptyText}>Нет активных лекарств</Text>
          )}
        </View>

        {/* Weekly log */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>История за неделю</Text>
          <View style={s.card}>
            {meds.map((med) => {
              const days = [];
              for (let i = 6; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                const key = d.toISOString().split('T')[0];
                const taken = (medLog[key] || []).includes(med.name);
                days.push({ key, taken, day: ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][d.getDay()] });
              }
              return (
                <View key={med.id} style={s.logRow}>
                  <Text style={s.logMedName} numberOfLines={1}>{med.name}</Text>
                  <View style={s.logDays}>
                    {days.map((d) => (
                      <View key={d.key} style={[s.logDot, d.taken && s.logDotTaken]}>
                        <Text style={s.logDotLabel}>{d.day}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={s.fab} onPress={() => setShowForm(true)}>
        <Text style={s.fabText}>+ Добавить лекарство</Text>
      </TouchableOpacity>

      {/* Add med modal */}
      <Modal visible={showForm} animationType="slide">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <View style={s.modal}>
            <View style={s.modalHeader}>
              <Text style={s.modalTitle}>Новое лекарство</Text>
              <TouchableOpacity onPress={() => setShowForm(false)}>
                <Text style={s.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
              {[
                { key: 'name', label: 'Название', placeholder: 'Atorvastatina STADA 10 мг' },
                { key: 'dose', label: 'Доза', placeholder: '1 таблетка в день' },
                { key: 'purpose', label: 'Назначение', placeholder: 'Снижение холестерина LDL' },
                { key: 'start', label: 'Дата начала (ГГГГ-ММ-ДД)', placeholder: today },
                { key: 'end', label: 'Дата окончания (необязательно)', placeholder: '' },
                { key: 'reminder_time', label: 'Время напоминания', placeholder: '21:00' },
              ].map((f) => (
                <View key={f.key}>
                  <Text style={s.inputLabel}>{f.label}</Text>
                  <TextInput
                    style={s.input}
                    value={form[f.key] || ''}
                    onChangeText={(v) => setForm({ ...form, [f.key]: v })}
                    placeholder={f.placeholder}
                    placeholderTextColor={colors.text2}
                  />
                </View>
              ))}
              <Text style={s.inputLabel}>Частота</Text>
              <View style={s.toggleRow}>
                {['daily', 'every15days', 'weekly'].map((freq) => {
                  const labels = { daily: 'Ежедневно', every15days: 'Раз в 15 дней', weekly: 'Еженедельно' };
                  return (
                    <TouchableOpacity
                      key={freq}
                      style={[s.toggleBtn, form.frequency === freq && s.toggleBtnActive]}
                      onPress={() => setForm({ ...form, frequency: freq })}
                    >
                      <Text style={[s.toggleBtnText, form.frequency === freq && s.toggleBtnTextActive]}>
                        {labels[freq]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
              <TouchableOpacity style={s.saveBtn} onPress={handleAddMed}>
                <Text style={s.saveBtnText}>Сохранить</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 10 },
  screenTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  todayLabel: { fontSize: 13, color: colors.text2 },
  section: { marginHorizontal: 16, marginBottom: 20 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: colors.text2, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 },
  medCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  medCardTaken: { borderColor: colors.green + '44' },
  medCardTop: { flexDirection: 'row', alignItems: 'center' },
  medIcon: { width: 44, height: 44, borderRadius: 10, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  medName: { fontSize: 14, fontWeight: '700', color: colors.text },
  medNameTaken: { color: colors.text2 },
  medDose: { fontSize: 12, color: colors.text2, marginTop: 2 },
  medPurpose: { fontSize: 12, color: colors.blue, marginTop: 2 },
  medMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  metaBadge: { backgroundColor: colors.bg, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: colors.border },
  metaBadgeText: { fontSize: 11, color: colors.text2 },
  takenBadge: { backgroundColor: colors.green + '22', borderRadius: 8, padding: 6, marginTop: 8, alignItems: 'center' },
  takenBadgeText: { color: colors.green, fontSize: 12, fontWeight: '600' },
  emptyText: { color: colors.text2, textAlign: 'center', padding: 20 },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: colors.border },
  logRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.border },
  logMedName: { flex: 1, fontSize: 12, color: colors.text2, marginRight: 8 },
  logDays: { flexDirection: 'row', gap: 4 },
  logDot: { width: 28, height: 28, borderRadius: 6, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border },
  logDotTaken: { backgroundColor: colors.green + '33', borderColor: colors.green },
  logDotLabel: { fontSize: 9, color: colors.text2 },
  fab: { position: 'absolute', bottom: 24, right: 16, left: 16, backgroundColor: colors.blue, borderRadius: 12, padding: 16, alignItems: 'center' },
  fabText: { color: colors.bg, fontWeight: '700', fontSize: 15 },
  modal: { flex: 1, backgroundColor: colors.bg },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 56, borderBottomWidth: 1, borderBottomColor: colors.border },
  modalTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  modalClose: { fontSize: 20, color: colors.text2, padding: 4 },
  inputLabel: { fontSize: 13, color: colors.text2, marginBottom: 6, marginTop: 14 },
  input: { backgroundColor: colors.surface, borderRadius: 10, borderWidth: 1, borderColor: colors.border, color: colors.text, fontSize: 15, padding: 12 },
  toggleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  toggleBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: colors.border },
  toggleBtnActive: { backgroundColor: colors.blue, borderColor: colors.blue },
  toggleBtnText: { color: colors.text2, fontSize: 13 },
  toggleBtnTextActive: { color: colors.bg, fontWeight: '700' },
  saveBtn: { backgroundColor: colors.blue, borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  saveBtnText: { color: colors.bg, fontWeight: '700', fontSize: 16 },
});
