import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StatusBar, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import TestsScreen from './src/screens/TestsScreen';
import ActivityScreen from './src/screens/ActivityScreen';
import MedsScreen from './src/screens/MedsScreen';
import ArchiveScreen from './src/screens/ArchiveScreen';
import { initializeData } from './src/utils/storage';
import { colors } from './src/theme/colors';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Главная: '🏠',
  Анализы: '🩺',
  Активность: '🏃',
  Лекарства: '💊',
  Архив: '📋',
};

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initializeData().then(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
        <ActivityIndicator color={colors.blue} size="large" />
        <Text style={{ color: colors.text2, marginTop: 12 }}>Загрузка...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: () => (
              <Text style={{ fontSize: 20 }}>{TAB_ICONS[route.name]}</Text>
            ),
            tabBarLabel: ({ focused, color }) => (
              <Text style={{ fontSize: 10, color, fontWeight: focused ? '700' : '400' }}>
                {route.name}
              </Text>
            ),
            tabBarStyle: {
              backgroundColor: colors.surface,
              borderTopColor: colors.border,
              borderTopWidth: 1,
              paddingBottom: 8,
              paddingTop: 6,
              height: 68,
            },
            tabBarActiveTintColor: colors.blue,
            tabBarInactiveTintColor: colors.text2,
            headerStyle: {
              backgroundColor: colors.bg,
              borderBottomColor: colors.border,
              borderBottomWidth: 1,
              elevation: 0,
              shadowOpacity: 0,
            },
            headerTitleStyle: {
              color: colors.text,
              fontWeight: '700',
              fontSize: 17,
            },
            headerTintColor: colors.text,
          })}
        >
          <Tab.Screen name="Главная" component={HomeScreen} />
          <Tab.Screen name="Анализы" component={TestsScreen} />
          <Tab.Screen name="Активность" component={ActivityScreen} />
          <Tab.Screen name="Лекарства" component={MedsScreen} />
          <Tab.Screen name="Архив" component={ArchiveScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
