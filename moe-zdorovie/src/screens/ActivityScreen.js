import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { BarChart } from 'react-native-chart-kit';
import { colors } from '../theme/colors';
import { getActivityDays, saveActivityDay, getGoals } from '../utils/storage';
import { todayStr, formatDate, calcStreak, getWeekDays } from '../utils/helpers';

const { width } = Dimensions.get('window');

const INTENSITY_OPTIONS = ['Лёгкая', 'Средняя', 'Интенсивная'];

export default function ActivityScreen() {
  const [goals, setGoals] = useState({ bike_minutes: 45, steps: 8000, water_liters: 2.3, plank_seconds: 60 });
  const [allDays, setAllDays] = useState({});
  const [today, setToday] = useState({
    bike: '',
    bikeIntensity: 'Средняя',
    steps: '',
    plankSets: '',
    plankSeconds: '',
    water: '',
    otherType: '',
    otherMin: '',
  });
  const [saved, setSaved] = useState(false);
  const [streak, setStreak] = useState(0);
  const todayKey = todayStr();

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    const [days, g] = await Promise.all([getActivityDays(), getGoals()]);
    setAllDays(days);
    setGoals(g);
    setStreak(calcStreak(days));
    if (days[todayKey]) {
      const d = days[todayKey];
      setToday({
        bike: d.bike ? String(d.bike) : '',
        bikeIntensity: d.bikeIntensity || 'Средняя',
        steps: d.steps ? String(d.steps) : '',
        plankSets: d.plankSets ? String(d.plankSets) : '',
        plankSeconds: d.plankSeconds ? String(d.plankSeconds) : '',
        water: d.water ? String(d.water) : '',
        otherType: d.otherType || '',
        otherMin: d.otherMin ? String(d.otherMin) : '',
      });
      setSaved(true);
    }
  }

  async function handleSave() {
    const dayData = {
      bike: parseFloat(today.bike) || 0,
      bikeIntensity: today.bikeIntensity,
      steps: parseInt(today.steps) || 0,
      plankSets: parseInt(today.plankSets) || 0,
      plankSeconds: parseInt(today.plankSeconds) || 0,
      water: parseFloat(today.water?.replace(',', '.')) || 0,
      otherType: today.otherType,
      otherMin: parseInt(today.otherMin) || 0,
    };
    const updated = await saveActivityDay(todayKey, dayData);
    setAllDays(updated);
    setStreak(calcStreak(updated));
    setSaved(true);
    Alert.alert('Сохранено', 'Активность за день записана');
  }

  const waterProgress = Math.min((parseFloat(today.water?.replace(',', '.')) || 0) / goals.water_liters, 1);

  const weekDays = getWeekDays();
  const weekBikeData = weekDays.map((d) => allDays[d.key]?.bike || 0);

  const weekChartData = {
    labels: weekDays.map((d) => d.label),
    datasets: [{ data: weekBikeData.map((v) => v || 0) }],
  };

  const russianToday = () => {
    const d = new Date();
    const months = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
    return `${d.getDate()} ${months[d.getMonth()]}`;
  };

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header */}
      <View style={s.header}>
        <View>
          <Text style={s.screenTitle}>Активность</Text>
          <Text style={s.todayLabel}>{russianToday()}</Text>
        </View>
        {streak > 0 && (
          <View style={s.streakBadge}>
            <Text style={s.streakIcon}>🔥</Text>
            <Text style={s.streakText}>{streak} дней</Text>
          </View>
        )}
      </View>

      {/* Велотренажёр */}
      <View style={s.card}>
        <Text style={s.cardTitle}>🚴 Велотренажёр</Text>
        <Text style={s.inputLabel}>Длительность (минуты)</Text>
        <TextInput
          style={s.input}
          keyboardType="number-pad"
          value={today.bike}
          onChangeText={(v) => setToday({ ...today, bike: v })}
          placeholder={`Цель: ${goals.bike_minutes} мин`}
          placeholderTextColor={colors.text2}
        />
        <Text style={s.inputLabel}>Интенсивность</Text>
        <View style={s.toggleRow}>
          {INTENSITY_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[s.toggleBtn, today.bikeIntensity === opt && s.toggleBtnActive]}
              onPress={() => setToday({ ...today, bikeIntensity: opt })}
            >
              <Text style={[s.toggleBtnText, today.bikeIntensity === opt && s.toggleBtnTextActive]}>
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {today.bike ? (
          <View style={s.progressWrap}>
            <View style={[s.progressBar, { width: `${Math.min((parseFloat(today.bike) / goals.bike_minutes) * 100, 100)}%`, backgroundColor: colors.blue }]} />
          </View>
        ) : null}
      </View>

      {/* Шаги */}
      <View style={s.card}>
        <Text style={s.cardTitle}>👟 Шаги</Text>
        <TextInput
          style={s.input}
          keyboardType="number-pad"
          value={today.steps}
          onChangeText={(v) => setToday({ ...today, steps: v })}
          placeholder={`Цель: ${goals.steps.toLocaleString()} шагов`}
          placeholderTextColor={colors.text2}
        />
        {today.steps ? (
          <View style={s.progressWrap}>
            <View style={[s.progressBar, { width: `${Math.min((parseInt(today.steps) / goals.steps) * 100, 100)}%`, backgroundColor: colors.green }]} />
          </View>
        ) : null}
      </View>

      {/* Планка */}
      <View style={s.card}>
        <Text style={s.cardTitle}>🧘 Планка</Text>
        <View style={s.rowInputs}>
          <View style={{ flex: 1, marginRight: 8 }}>
            <Text style={s.inputLabel}>Подходов</Text>
            <TextInput
              style={s.input}
              keyboardType="number-pad"
              value={today.plankSets}
              onChangeText={(v) => setToday({ ...today, plankSets: v })}
              placeholder="3"
              placeholderTextColor={colors.text2}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.inputLabel}>Секунд каждый</Text>
            <TextInput
              style={s.input}
              keyboardType="number-pad"
              value={today.plankSeconds}
              onChangeText={(v) => setToday({ ...today, plankSeconds: v })}
              placeholder={`${goals.plank_seconds}`}
              placeholderTextColor={colors.text2}
            />
          </View>
        </View>
      </View>

      {/* Вода */}
      <View style={s.card}>
        <Text style={s.cardTitle}>💧 Вода</Text>
        <Text style={s.inputLabel}>Объём (литры) — цель: {goals.water_liters} л</Text>
        <TextInput
          style={s.input}
          keyboardType="decimal-pad"
          value={today.water}
          onChangeText={(v) => setToday({ ...today, water: v })}
          placeholder="2.3"
          placeholderTextColor={colors.text2}
        />
        <View style={s.progressWrap}>
          <View style={[s.progressBar, { width: `${waterProgress * 100}%`, backgroundColor: colors.blue }]} />
        </View>
        <Text style={s.progressLabel}>
          {parseFloat(today.water?.replace(',', '.') || 0).toFixed(1)} / {goals.water_liters} л
        </Text>
      </View>

      {/* Другое */}
      <View style={s.card}>
        <Text style={s.cardTitle}>🏋️ Другое упражнение</Text>
        <Text style={s.inputLabel}>Тип</Text>
        <TextInput
          style={s.input}
          value={today.otherType}
          onChangeText={(v) => setToday({ ...today, otherType: v })}
          placeholder="напр. плавание, йога"
          placeholderTextColor={colors.text2}
        />
        <Text style={s.inputLabel}>Длительность (минуты)</Text>
        <TextInput
          style={s.input}
          keyboardType="number-pad"
          value={today.otherMin}
          onChangeText={(v) => setToday({ ...today, otherMin: v })}
          placeholder="30"
          placeholderTextColor={colors.text2}
        />
      </View>

      {/* Week chart */}
      <View style={s.chartCard}>
        <Text style={s.cardTitle}>📊 Велосипед за неделю (мин)</Text>
        <BarChart
          data={weekChartData}
          width={width - 64}
          height={150}
          chartConfig={{
            backgroundGradientFrom: colors.surface,
            backgroundGradientTo: colors.surface,
            color: () => colors.blue,
            labelColor: () => colors.text2,
            propsForBackgroundLines: { stroke: colors.border },
            decimalPlaces: 0,
          }}
          style={{ borderRadius: 8, marginTop: 8 }}
          showValuesOnTopOfBars
          withInnerLines={false}
        />
        <View style={s.goalLine}>
          <Text style={s.goalLineText}>Цель: {goals.bike_minutes} мин/день</Text>
        </View>
      </View>

      {/* Save button */}
      <TouchableOpacity style={s.saveBtn} onPress={handleSave}>
        <Text style={s.saveBtnText}>{saved ? '✓ Обновить день' : 'Сохранить день'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, paddingTop: 10 },
  screenTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  todayLabel: { fontSize: 13, color: colors.text2, marginTop: 2 },
  streakBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: colors.orange },
  streakIcon: { fontSize: 16, marginRight: 4 },
  streakText: { color: colors.orange, fontWeight: '700', fontSize: 13 },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginHorizontal: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  chartCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginHorizontal: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 10 },
  inputLabel: { fontSize: 12, color: colors.text2, marginBottom: 6, marginTop: 8 },
  input: { backgroundColor: colors.bg, borderRadius: 10, borderWidth: 1, borderColor: colors.border, color: colors.text, fontSize: 16, padding: 12 },
  toggleRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  toggleBtn: { flex: 1, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  toggleBtnActive: { backgroundColor: colors.blue, borderColor: colors.blue },
  toggleBtnText: { color: colors.text2, fontSize: 13 },
  toggleBtnTextActive: { color: colors.bg, fontWeight: '700' },
  progressWrap: { height: 6, backgroundColor: colors.border, borderRadius: 3, marginTop: 10, overflow: 'hidden' },
  progressBar: { height: '100%', borderRadius: 3 },
  progressLabel: { fontSize: 12, color: colors.text2, marginTop: 4, textAlign: 'right' },
  rowInputs: { flexDirection: 'row' },
  goalLine: { marginTop: 6 },
  goalLineText: { fontSize: 12, color: colors.text2, textAlign: 'center' },
  saveBtn: { backgroundColor: colors.green, borderRadius: 12, padding: 16, alignItems: 'center', marginHorizontal: 16, marginTop: 8 },
  saveBtnText: { color: colors.bg, fontWeight: '700', fontSize: 16 },
});
