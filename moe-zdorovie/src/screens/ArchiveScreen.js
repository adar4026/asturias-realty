import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { getVisits, getClosedCases, getOrgans, saveVisit } from '../utils/storage';
import { formatDate, todayStr } from '../utils/helpers';

const TABS = ['Визиты', 'Дела', 'Органы'];

export default function ArchiveScreen() {
  const [tab, setTab] = useState(0);
  const [visits, setVisits] = useState([]);
  const [cases, setCases] = useState([]);
  const [organs, setOrgans] = useState([]);
  const [expandedCase, setExpandedCase] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: todayStr(), doctor: '', desc: '' });

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    const [v, c, o] = await Promise.all([getVisits(), getClosedCases(), getOrgans()]);
    setVisits(v);
    setCases(c);
    setOrgans(o);
  }

  async function handleAddVisit() {
    if (!form.doctor) return;
    const updated = await saveVisit({ ...form, status: 'done' });
    setVisits(updated);
    setShowForm(false);
    setForm({ date: todayStr(), doctor: '', desc: '' });
  }

  function organColor(status) {
    return status === 'ok' ? colors.green : status === 'warn' ? colors.orange : colors.red;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {/* Tab bar */}
      <View style={s.tabBar}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[s.tab, tab === i && s.tabActive]} onPress={() => setTab(i)}>
            <Text style={[s.tabText, tab === i && s.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Визиты */}
        {tab === 0 && (
          <View style={s.section}>
            {visits.map((v) => (
              <View key={v.id} style={s.visitCard}>
                <View style={s.visitHeader}>
                  <Text style={s.visitDate}>{formatDate(v.date)}</Text>
                  <View style={s.doneBadge}>
                    <Text style={s.doneBadgeText}>✓</Text>
                  </View>
                </View>
                <Text style={s.visitDoctor}>{v.doctor}</Text>
                {v.desc ? <Text style={s.visitDesc}>{v.desc}</Text> : null}
              </View>
            ))}
          </View>
        )}

        {/* Закрытые дела */}
        {tab === 1 && (
          <View style={s.section}>
            {cases.map((c) => (
              <View key={c.id} style={s.caseCard}>
                <TouchableOpacity style={s.caseHeader} onPress={() => setExpandedCase(expandedCase === c.id ? null : c.id)}>
                  <View style={s.caseTitleRow}>
                    <View style={s.closedBadge}>
                      <Text style={s.closedBadgeText}>ЗАКРЫТО</Text>
                    </View>
                    <Text style={s.caseTitle}>{c.title}</Text>
                  </View>
                  <Text style={s.caseExpand}>{expandedCase === c.id ? '▲' : '▼'}</Text>
                </TouchableOpacity>
                {expandedCase === c.id && (
                  <View style={s.timeline}>
                    {c.timeline.map((e, idx) => (
                      <View key={idx} style={s.timelineItem}>
                        <View style={s.timelineDotWrap}>
                          <View style={s.timelineDot} />
                          {idx < c.timeline.length - 1 && <View style={s.timelineLine} />}
                        </View>
                        <View style={s.timelineContent}>
                          <Text style={s.timelineDate}>{formatDate(e.date)}</Text>
                          <Text style={s.timelineEvent}>{e.event}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Органы */}
        {tab === 2 && (
          <View style={s.section}>
            <Text style={s.sectionSubtitle}>Обследования органов</Text>
            {organs.map((o) => (
              <View key={o.id} style={s.organCard}>
                <View style={[s.organStatus, { backgroundColor: organColor(o.status) + '22' }]}>
                  <Text style={{ fontSize: 16 }}>{o.status === 'ok' ? '✓' : '!'}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.organName}>{o.organ}</Text>
                  <Text style={s.organDate}>{formatDate(o.date)}</Text>
                </View>
                <View style={[s.organBadge, { backgroundColor: organColor(o.status) + '22', borderColor: organColor(o.status) }]}>
                  <Text style={[s.organBadgeText, { color: organColor(o.status) }]}>
                    {o.status === 'ok' ? 'Норма' : 'Внимание'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* FAB for visits */}
      {tab === 0 && (
        <TouchableOpacity style={s.fab} onPress={() => setShowForm(true)}>
          <Text style={s.fabText}>+ Добавить визит</Text>
        </TouchableOpacity>
      )}

      {/* Add visit modal */}
      <Modal visible={showForm} animationType="slide">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <View style={s.modal}>
            <View style={s.modalHeader}>
              <Text style={s.modalTitle}>Новый визит</Text>
              <TouchableOpacity onPress={() => setShowForm(false)}>
                <Text style={s.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
              {[
                { key: 'date', label: 'Дата (ГГГГ-ММ-ДД)', placeholder: todayStr() },
                { key: 'doctor', label: 'Врач / учреждение', placeholder: 'Кардиолог · ЭКГ' },
                { key: 'desc', label: 'Описание / результат', placeholder: 'Всё хорошо.' },
              ].map((f) => (
                <View key={f.key}>
                  <Text style={s.inputLabel}>{f.label}</Text>
                  <TextInput
                    style={[s.input, f.key === 'desc' && { minHeight: 80 }]}
                    multiline={f.key === 'desc'}
                    value={form[f.key] || ''}
                    onChangeText={(v) => setForm({ ...form, [f.key]: v })}
                    placeholder={f.placeholder}
                    placeholderTextColor={colors.text2}
                  />
                </View>
              ))}
              <TouchableOpacity style={s.saveBtn} onPress={handleAddVisit}>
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
  tabBar: { flexDirection: 'row', backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: colors.blue },
  tabText: { fontSize: 14, color: colors.text2, fontWeight: '600' },
  tabTextActive: { color: colors.blue },
  section: { padding: 16 },
  sectionSubtitle: { fontSize: 13, color: colors.text2, marginBottom: 12 },
  visitCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  visitHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  visitDate: { fontSize: 12, color: colors.text2 },
  doneBadge: { backgroundColor: colors.green + '22', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  doneBadgeText: { color: colors.green, fontSize: 11, fontWeight: '700' },
  visitDoctor: { fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 4 },
  visitDesc: { fontSize: 13, color: colors.text2, lineHeight: 18 },
  caseCard: { backgroundColor: colors.surface, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: colors.border, overflow: 'hidden' },
  caseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14 },
  caseTitleRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  closedBadge: { backgroundColor: colors.green + '22', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, marginRight: 10 },
  closedBadgeText: { color: colors.green, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  caseTitle: { fontSize: 14, fontWeight: '700', color: colors.text, flex: 1 },
  caseExpand: { color: colors.text2, fontSize: 12 },
  timeline: { paddingHorizontal: 16, paddingBottom: 14, borderTopWidth: 1, borderTopColor: colors.border },
  timelineItem: { flexDirection: 'row', marginTop: 12 },
  timelineDotWrap: { alignItems: 'center', marginRight: 12, paddingTop: 3 },
  timelineDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.blue },
  timelineLine: { width: 1, flex: 1, backgroundColor: colors.border, marginTop: 4, minHeight: 20 },
  timelineContent: { flex: 1 },
  timelineDate: { fontSize: 11, color: colors.text2, marginBottom: 2 },
  timelineEvent: { fontSize: 13, color: colors.text, lineHeight: 18 },
  organCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 12, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: colors.border },
  organStatus: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  organName: { fontSize: 14, fontWeight: '600', color: colors.text },
  organDate: { fontSize: 11, color: colors.text2, marginTop: 2 },
  organBadge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1 },
  organBadgeText: { fontSize: 12, fontWeight: '700' },
  fab: { position: 'absolute', bottom: 24, right: 16, left: 16, backgroundColor: colors.blue, borderRadius: 12, padding: 16, alignItems: 'center' },
  fabText: { color: colors.bg, fontWeight: '700', fontSize: 15 },
  modal: { flex: 1, backgroundColor: colors.bg },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 56, borderBottomWidth: 1, borderBottomColor: colors.border },
  modalTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  modalClose: { fontSize: 20, color: colors.text2, padding: 4 },
  inputLabel: { fontSize: 13, color: colors.text2, marginBottom: 6, marginTop: 14 },
  input: { backgroundColor: colors.surface, borderRadius: 10, borderWidth: 1, borderColor: colors.border, color: colors.text, fontSize: 15, padding: 12 },
  saveBtn: { backgroundColor: colors.blue, borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 24 },
  saveBtnText: { color: colors.bg, fontWeight: '700', fontSize: 16 },
});
