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
  Alert,
  Dimensions,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LineChart } from 'react-native-chart-kit';
import { colors } from '../theme/colors';
import { getTests, saveTest } from '../utils/storage';
import { formatDate, getValueColor } from '../utils/helpers';
import { REFERENCE_VALUES } from '../data/initialData';

const { width } = Dimensions.get('window');

const FIELDS = [
  { key: 'chol', label: 'Холестерин общий', unit: 'mg/dl' },
  { key: 'ldl', label: 'LDL холестерин', unit: 'mg/dl' },
  { key: 'hdl', label: 'HDL холестерин', unit: 'mg/dl' },
  { key: 'trig', label: 'Триглицериды', unit: 'mg/dl' },
  { key: 'glucose', label: 'Глюкоза', unit: 'mg/dl' },
  { key: 'hba1c', label: 'HbA1c', unit: '%' },
  { key: 'vitd', label: 'Витамин D3', unit: 'ng/mL' },
  { key: 'tsh', label: 'ТТГ', unit: 'mUI/L' },
  { key: 'psa', label: 'PSA', unit: 'ng/ml' },
  { key: 'hgb', label: 'Гемоглобин', unit: 'g/dl' },
  { key: 'hct', label: 'Гематокрит', unit: '%' },
];

const CHART_METRICS = FIELDS.map((f) => ({ key: f.key, label: f.label }));

export default function TestsScreen() {
  const [tests, setTests] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [selectedChart, setSelectedChart] = useState('chol');
  const [showChart, setShowChart] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadTests();
    }, [])
  );

  async function loadTests() {
    const data = await getTests();
    setTests(data);
  }

  async function handleSave() {
    if (!formData.date) {
      Alert.alert('Ошибка', 'Укажите дату анализа');
      return;
    }
    const test = { ...formData };
    FIELDS.forEach((f) => {
      if (test[f.key] !== undefined && test[f.key] !== '') {
        test[f.key] = parseFloat(String(test[f.key]).replace(',', '.')) || null;
      } else {
        test[f.key] = null;
      }
    });
    const updated = await saveTest(test);
    setTests(updated);
    setShowForm(false);
    setFormData({});
  }

  function getChartData() {
    const sorted = [...tests].sort((a, b) => new Date(a.date) - new Date(b.date));
    const points = sorted.filter((t) => t[selectedChart] !== null && t[selectedChart] !== undefined);
    if (points.length < 2) return null;
    return {
      labels: points.map((t) => {
        const d = new Date(t.date);
        return `${d.getDate()}/${d.getMonth() + 1}`;
      }),
      datasets: [{ data: points.map((t) => t[selectedChart]) }],
    };
  }

  const chartData = getChartData();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        {/* Chart toggle */}
        <View style={s.topBar}>
          <Text style={s.screenTitle}>Анализы крови</Text>
          <TouchableOpacity style={s.chartToggle} onPress={() => setShowChart(!showChart)}>
            <Text style={s.chartToggleText}>{showChart ? 'Список' : 'График'}</Text>
          </TouchableOpacity>
        </View>

        {showChart && (
          <View style={s.chartSection}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.metricPicker}>
              {CHART_METRICS.map((m) => {
                const hasData = tests.some((t) => t[m.key] !== null && t[m.key] !== undefined);
                if (!hasData) return null;
                return (
                  <TouchableOpacity
                    key={m.key}
                    style={[s.metricChip, selectedChart === m.key && s.metricChipActive]}
                    onPress={() => setSelectedChart(m.key)}
                  >
                    <Text style={[s.metricChipText, selectedChart === m.key && s.metricChipTextActive]}>
                      {m.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            {chartData ? (
              <LineChart
                data={chartData}
                width={width - 32}
                height={200}
                chartConfig={{
                  backgroundGradientFrom: colors.surface,
                  backgroundGradientTo: colors.surface,
                  color: () => colors.blue,
                  labelColor: () => colors.text2,
                  propsForDots: { r: '5', strokeWidth: '2', stroke: colors.blue, fill: colors.bg },
                  propsForBackgroundLines: { stroke: colors.border },
                  decimalPlaces: 1,
                }}
                bezier
                style={s.chart}
              />
            ) : (
              <Text style={s.noData}>Недостаточно данных для графика</Text>
            )}
          </View>
        )}

        {/* Tests list */}
        <View style={s.section}>
          {tests.map((test) => (
            <View key={test.id} style={s.testCard}>
              <Text style={s.testDate}>{formatDate(test.date)}</Text>
              {test.note ? <Text style={s.testNote}>{test.note}</Text> : null}
              <View style={s.metricsGrid}>
                {FIELDS.map((f) => {
                  const val = test[f.key];
                  if (val === null || val === undefined) return null;
                  const c = getValueColor(f.key, val);
                  return (
                    <View key={f.key} style={s.metricItem}>
                      <Text style={s.metricLabel}>{f.label}</Text>
                      <Text style={[s.metricValue, { color: c }]}>
                        {val} <Text style={s.metricUnit}>{f.unit}</Text>
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity style={s.fab} onPress={() => { setFormData({ date: new Date().toISOString().split('T')[0] }); setShowForm(true); }}>
        <Text style={s.fabText}>+ Добавить анализ</Text>
      </TouchableOpacity>

      {/* Add test modal */}
      <Modal visible={showForm} animationType="slide">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <View style={s.modal}>
            <View style={s.modalHeader}>
              <Text style={s.modalTitle}>Новый анализ</Text>
              <TouchableOpacity onPress={() => { setShowForm(false); setFormData({}); }}>
                <Text style={s.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
              <Text style={s.inputLabel}>Дата анализа</Text>
              <TextInput
                style={s.input}
                value={formData.date || ''}
                onChangeText={(v) => setFormData({ ...formData, date: v })}
                placeholder="ГГГГ-ММ-ДД"
                placeholderTextColor={colors.text2}
              />
              {FIELDS.map((f) => (
                <View key={f.key}>
                  <Text style={s.inputLabel}>{f.label} ({f.unit})</Text>
                  <TextInput
                    style={s.input}
                    keyboardType="decimal-pad"
                    value={formData[f.key] !== undefined ? String(formData[f.key]) : ''}
                    onChangeText={(v) => setFormData({ ...formData, [f.key]: v })}
                    placeholderTextColor={colors.text2}
                  />
                </View>
              ))}
              <Text style={s.inputLabel}>Заметка</Text>
              <TextInput
                style={[s.input, { minHeight: 60 }]}
                multiline
                value={formData.note || ''}
                onChangeText={(v) => setFormData({ ...formData, note: v })}
                placeholder='напр. "сдано не натощак"'
                placeholderTextColor={colors.text2}
              />
              <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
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
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 10 },
  screenTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  chartToggle: { backgroundColor: colors.surface, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1, borderColor: colors.border },
  chartToggleText: { color: colors.blue, fontSize: 13, fontWeight: '600' },
  chartSection: { marginHorizontal: 16, marginBottom: 16 },
  metricPicker: { marginBottom: 12 },
  metricChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: colors.surface, marginRight: 8, borderWidth: 1, borderColor: colors.border },
  metricChipActive: { backgroundColor: colors.blue, borderColor: colors.blue },
  metricChipText: { color: colors.text2, fontSize: 12 },
  metricChipTextActive: { color: colors.bg, fontWeight: '700' },
  chart: { borderRadius: 12 },
  noData: { color: colors.text2, textAlign: 'center', padding: 20 },
  section: { paddingHorizontal: 16 },
  testCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  testDate: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4 },
  testNote: { fontSize: 12, color: colors.orange, marginBottom: 8, fontStyle: 'italic' },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  metricItem: { width: '47%', backgroundColor: colors.bg, borderRadius: 8, padding: 10, borderWidth: 1, borderColor: colors.border },
  metricLabel: { fontSize: 11, color: colors.text2, marginBottom: 2 },
  metricValue: { fontSize: 14, fontWeight: '700' },
  metricUnit: { fontSize: 11, fontWeight: '400', color: colors.text2 },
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
