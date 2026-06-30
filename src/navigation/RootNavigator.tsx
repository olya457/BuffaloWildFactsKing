import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

import LoaderScreen from '../screens/LoaderScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import MenuScreen from '../screens/MenuScreen';
import SettingsScreen from '../screens/SettingsScreen';
import GamePlayScreen from '../screens/GamePlayScreen';
import SkinsScreen from '../screens/SkinsScreen';
import AchievementsScreen from '../screens/AchievementsScreen';
import AnimalIndexCanadaScreen from '../screens/AnimalIndexCanadaScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Loader" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loader" component={LoaderScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Menu" component={MenuScreen} />
      <Stack.Screen name="AnimalIndexCanada" component={AnimalIndexCanadaScreen} />

      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="GamePlay" component={GamePlayScreen} />
      <Stack.Screen name="Skins" component={SkinsScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
    </Stack.Navigator>
  );
}
