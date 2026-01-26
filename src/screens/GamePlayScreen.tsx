import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  Pressable,
  Animated,
  Easing,
  Modal,
  useWindowDimensions,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'GamePlay'>;

const BACKGROUND_IMAGE = require('../assets/background2.png');

const ICON_COIN = require('../assets/icon_coin.png');
const ICON_HEART = require('../assets/heart_icon.png');
const BUTTON_CONTAINER_IMAGE = require('../assets/button_container.png');

const CATEGORY_FOREST_IMAGE = require('../assets/cat_forest.png');
const CATEGORY_GRASS_IMAGE = require('../assets/cat_grass.png');
const CATEGORY_COLD_IMAGE = require('../assets/cat_cold.png');
const CATEGORY_COLDBLOOD_IMAGE = require('../assets/cat_coldblood.png');
const CATEGORY_NIGHT_IMAGE = require('../assets/cat_night.png');
const CATEGORY_DESERT_IMAGE = require('../assets/cat_desert.png');
const CATEGORY_WETLAND_IMAGE = require('../assets/cat_wetland.png');
const CATEGORY_MOUNTAIN_IMAGE = require('../assets/cat_mountain.png');
const CATEGORY_OCEAN_IMAGE = require('../assets/cat_ocean.png');
const CATEGORY_INSECTS_IMAGE = require('../assets/cat_insects.png');

const PLAYER_SKIN_BUFFALO_IMAGE = require('../assets/skin_buffalo_player.png');
const PLAYER_SKIN_DEER_IMAGE = require('../assets/skin_deer_player.png');
const PLAYER_SKIN_LYNX_IMAGE = require('../assets/skin_lynx_player.png');
const PLAYER_SKIN_WOLF_IMAGE = require('../assets/skin_wolf_player.png');

type SkinId = 'buffalo' | 'deer' | 'lynx' | 'wolf';

type CategoryId =
  | 'forest'
  | 'grass'
  | 'cold'
  | 'coldblood'
  | 'night'
  | 'desert'
  | 'wetland'
  | 'mountain'
  | 'ocean'
  | 'insects';

type StatementItem = {
  id: string;
  categoryId: CategoryId;
  text: string;
  isTrue: boolean;
};

type AchievementId = 'first_steps' | 'true_streak' | 'survivor' | 'champion';

const STORAGE_KEY_COINS = 'BWFK_COINS';
const STORAGE_KEY_ACTIVE_SKIN = 'BWFK_ACTIVE_SKIN';
const STORAGE_KEY_ACHIEVEMENTS = 'BWFK_ACHIEVEMENTS';

function clampNumber(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function pickRandomItems<T>(array: T[], count: number) {
  const copy = [...array];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    const temporary = copy[index];
    copy[index] = copy[randomIndex];
    copy[randomIndex] = temporary;
  }
  return copy.slice(0, count);
}

const DEFAULT_ACHIEVEMENTS: Record<AchievementId, boolean> = {
  first_steps: false,
  true_streak: false,
  survivor: false,
  champion: false,
};

async function readAchievements(): Promise<Record<AchievementId, boolean>> {
  try {
    const stored = await AsyncStorage.getItem(STORAGE_KEY_ACHIEVEMENTS);
    if (!stored) return { ...DEFAULT_ACHIEVEMENTS };
    const parsed = JSON.parse(stored) as Partial<Record<AchievementId, boolean>>;
    return {
      first_steps: !!parsed.first_steps,
      true_streak: !!parsed.true_streak,
      survivor: !!parsed.survivor,
      champion: !!parsed.champion,
    };
  } catch {
    return { ...DEFAULT_ACHIEVEMENTS };
  }
}

async function writeAchievements(next: Record<AchievementId, boolean>) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY_ACHIEVEMENTS, JSON.stringify(next));
  } catch {}
}

function AnswerButton(props: {
  label: string;
  state: 'idle' | 'correct' | 'wrong';
  disabled: boolean;
  width: number;
  height: number;
  onPress: () => void;
  isTiny: boolean;
}) {
  const { label, state, disabled, width, height, onPress, isTiny } = props;

  const backgroundColor =
    state === 'correct'
      ? 'rgba(40,190,90,0.95)'
      : state === 'wrong'
      ? 'rgba(220,60,60,0.95)'
      : 'rgba(190,140,255,0.92)';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        {
          width,
          height,
          borderRadius: 14,
          backgroundColor,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.92 : pressed ? 0.88 : 1,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
      ]}
    >
      <Text style={{ color: '#1A0F00', fontWeight: '900', fontSize: isTiny ? 16 : 18 }}>{label}</Text>
    </Pressable>
  );
}

export default function GamePlayScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const safeAreaInsets = useSafeAreaInsets();

  const isSmallDevice = height < 720 || width < 360;
  const isTinyDevice = height < 660 || width < 350;

  const categoryImageMap = useMemo<Record<CategoryId, any>>(
    () => ({
      forest: CATEGORY_FOREST_IMAGE,
      grass: CATEGORY_GRASS_IMAGE,
      cold: CATEGORY_COLD_IMAGE,
      coldblood: CATEGORY_COLDBLOOD_IMAGE,
      night: CATEGORY_NIGHT_IMAGE,
      desert: CATEGORY_DESERT_IMAGE,
      wetland: CATEGORY_WETLAND_IMAGE,
      mountain: CATEGORY_MOUNTAIN_IMAGE,
      ocean: CATEGORY_OCEAN_IMAGE,
      insects: CATEGORY_INSECTS_IMAGE,
    }),
    []
  );

  const skinMetaMap = useMemo<Record<SkinId, { lives: number; bonus: number; img: any }>>(
    () => ({
      buffalo: { lives: 2, bonus: 5, img: PLAYER_SKIN_BUFFALO_IMAGE },
      deer: { lives: 4, bonus: 10, img: PLAYER_SKIN_DEER_IMAGE },
      lynx: { lives: 3, bonus: 15, img: PLAYER_SKIN_LYNX_IMAGE },
      wolf: { lives: 5, bonus: 20, img: PLAYER_SKIN_WOLF_IMAGE },
    }),
    []
  );

  const statements: StatementItem[] = useMemo(
    () => [
      { id: 'forest_1', categoryId: 'forest', text: 'Many forest animals use camouflage to blend into trees and shadows.', isTrue: true },
      { id: 'forest_2', categoryId: 'forest', text: 'Forest animals often rely on hearing and smell more than sight to stay safe.', isTrue: true },
      { id: 'forest_3', categoryId: 'forest', text: 'Some forest animals store food to survive colder seasons.', isTrue: true },
      { id: 'forest_4', categoryId: 'forest', text: 'Forest animals can be active both during the day and at night, depending on the species.', isTrue: true },
      { id: 'forest_5', categoryId: 'forest', text: 'Many forest animals use burrows, dens, or hollow logs for shelter.', isTrue: true },
      { id: 'forest_6', categoryId: 'forest', text: 'All forest animals are active only at night.', isTrue: false },
      { id: 'forest_7', categoryId: 'forest', text: 'Forest animals never change their behavior between summer and winter.', isTrue: false },
      { id: 'forest_8', categoryId: 'forest', text: 'Every forest animal lives alone and avoids others completely.', isTrue: false },
      { id: 'forest_9', categoryId: 'forest', text: 'Forest animals cannot survive without constant access to fresh water every hour.', isTrue: false },
      { id: 'forest_10', categoryId: 'forest', text: 'Forest animals do not communicate with sounds or body signals.', isTrue: false },

      { id: 'grass_1', categoryId: 'grass', text: 'Many grassland animals have strong legs for running long distances.', isTrue: true },
      { id: 'grass_2', categoryId: 'grass', text: 'Living in open spaces often means grassland animals rely on speed or group behavior for safety.', isTrue: true },
      { id: 'grass_3', categoryId: 'grass', text: 'Some grassland animals migrate or move seasonally to find food and water.', isTrue: true },
      { id: 'grass_4', categoryId: 'grass', text: 'Grassland animals often use wide vision to spot danger from far away.', isTrue: true },
      { id: 'grass_5', categoryId: 'grass', text: 'Many grassland animals eat plants, seeds, or grasses as a main food source.', isTrue: true },
      { id: 'grass_6', categoryId: 'grass', text: 'Grassland animals never live in groups.', isTrue: false },
      { id: 'grass_7', categoryId: 'grass', text: 'Grassland animals can only survive in cold climates.', isTrue: false },
      { id: 'grass_8', categoryId: 'grass', text: 'All grassland animals are predators that hunt other animals.', isTrue: false },
      { id: 'grass_9', categoryId: 'grass', text: 'Grassland animals do not need shelter because there is no bad weather in open areas.', isTrue: false },
      { id: 'grass_10', categoryId: 'grass', text: 'Grassland animals cannot run and mostly move by crawling.', isTrue: false },

      { id: 'cold_1', categoryId: 'cold', text: 'Many cold-climate animals have thick fur or feathers for insulation.', isTrue: true },
      { id: 'cold_2', categoryId: 'cold', text: 'Some animals in cold regions change coat color to blend into snowy environments.', isTrue: true },
      { id: 'cold_3', categoryId: 'cold', text: 'Cold-climate animals often conserve energy by resting more during harsh weather.', isTrue: true },
      { id: 'cold_4', categoryId: 'cold', text: 'Some cold-climate animals have adaptations that reduce heat loss in ears, paws, or tails.', isTrue: true },
      { id: 'cold_5', categoryId: 'cold', text: 'Many animals in cold areas store extra fat to help survive winter.', isTrue: true },
      { id: 'cold_6', categoryId: 'cold', text: 'Cold-climate animals never get hungry because snow provides food.', isTrue: false },
      { id: 'cold_7', categoryId: 'cold', text: 'All cold-climate animals hibernate for the entire winter.', isTrue: false },
      { id: 'cold_8', categoryId: 'cold', text: 'Cold-climate animals cannot swim in cold water.', isTrue: false },
      { id: 'cold_9', categoryId: 'cold', text: 'Cold-climate animals do not need shelter because they are immune to cold.', isTrue: false },
      { id: 'cold_10', categoryId: 'cold', text: 'Cold-climate animals cannot survive above freezing temperatures.', isTrue: false },

      { id: 'coldblood_1', categoryId: 'coldblood', text: 'Cold-blooded animals rely on external heat sources to regulate body temperature.', isTrue: true },
      { id: 'coldblood_2', categoryId: 'coldblood', text: 'Many cold-blooded animals are more active when the environment is warm.', isTrue: true },
      { id: 'coldblood_3', categoryId: 'coldblood', text: 'Some cold-blooded animals bask in the sun to gain energy and warmth.', isTrue: true },
      { id: 'coldblood_4', categoryId: 'coldblood', text: 'Cold-blooded animals can live in a wide range of habitats, including deserts and wetlands.', isTrue: true },
      { id: 'coldblood_5', categoryId: 'coldblood', text: 'Cold-blooded animals often slow down when temperatures drop.', isTrue: true },
      { id: 'coldblood_6', categoryId: 'coldblood', text: 'Cold-blooded animals are always cold and cannot move at all.', isTrue: false },
      { id: 'coldblood_7', categoryId: 'coldblood', text: 'Cold-blooded animals cannot live in water.', isTrue: false },
      { id: 'coldblood_8', categoryId: 'coldblood', text: 'Cold-blooded animals do not need oxygen to survive.', isTrue: false },
      { id: 'coldblood_9', categoryId: 'coldblood', text: 'All cold-blooded animals are poisonous.', isTrue: false },
      { id: 'coldblood_10', categoryId: 'coldblood', text: 'Cold-blooded animals cannot survive in warm climates.', isTrue: false },

      { id: 'night_1', categoryId: 'night', text: 'Many night animals have strong hearing to detect movement in the dark.', isTrue: true },
      { id: 'night_2', categoryId: 'night', text: 'Some night animals have eyes adapted for low-light conditions.', isTrue: true },
      { id: 'night_3', categoryId: 'night', text: 'Being active at night can help animals avoid daytime heat or predators.', isTrue: true },
      { id: 'night_4', categoryId: 'night', text: 'Many night animals use smell to find food more efficiently.', isTrue: true },
      { id: 'night_5', categoryId: 'night', text: 'Some night animals communicate using calls or sounds that travel far at night.', isTrue: true },
      { id: 'night_6', categoryId: 'night', text: 'Night animals are blind because they live in darkness.', isTrue: false },
      { id: 'night_7', categoryId: 'night', text: 'Night animals never sleep and are active all the time.', isTrue: false },
      { id: 'night_8', categoryId: 'night', text: 'Night animals cannot live in forests or deserts.', isTrue: false },
      { id: 'night_9', categoryId: 'night', text: 'Night animals only eat plants and never hunt or scavenge.', isTrue: false },
      { id: 'night_10', categoryId: 'night', text: 'Night animals cannot survive during daylight hours.', isTrue: false },

      { id: 'desert_1', categoryId: 'desert', text: 'Many desert animals are active at dawn or at night to avoid extreme heat.', isTrue: true },
      { id: 'desert_2', categoryId: 'desert', text: 'Some desert animals can survive long periods with little water.', isTrue: true },
      { id: 'desert_3', categoryId: 'desert', text: 'Desert animals often have body features that help reduce heat gain.', isTrue: true },
      { id: 'desert_4', categoryId: 'desert', text: 'Many desert animals use burrows or shade to stay cool.', isTrue: true },
      { id: 'desert_5', categoryId: 'desert', text: 'Desert animals may get moisture from the food they eat.', isTrue: true },
      { id: 'desert_6', categoryId: 'desert', text: 'Desert animals never need water because they do not lose any moisture.', isTrue: false },
      { id: 'desert_7', categoryId: 'desert', text: 'All desert animals are large and cannot hide underground.', isTrue: false },
      { id: 'desert_8', categoryId: 'desert', text: 'Desert animals cannot live in sandy environments.', isTrue: false },
      { id: 'desert_9', categoryId: 'desert', text: 'Desert animals only eat meat and never eat plants.', isTrue: false },
      { id: 'desert_10', categoryId: 'desert', text: 'Desert animals are active only at midday when it is hottest.', isTrue: false },

      { id: 'wetland_1', categoryId: 'wetland', text: 'Many wetland animals depend on water plants and insects for food.', isTrue: true },
      { id: 'wetland_2', categoryId: 'wetland', text: 'Some water animals have special body shapes to swim efficiently.', isTrue: true },
      { id: 'wetland_3', categoryId: 'wetland', text: 'Wetlands can provide shelter and nesting areas for many species.', isTrue: true },
      { id: 'wetland_4', categoryId: 'wetland', text: 'Some animals can hold their breath underwater for short periods.', isTrue: true },
      { id: 'wetland_5', categoryId: 'wetland', text: 'Many wetland animals use camouflage to hide in reeds and muddy water.', isTrue: true },
      { id: 'wetland_6', categoryId: 'wetland', text: 'Wetland animals cannot survive if the water level changes.', isTrue: false },
      { id: 'wetland_7', categoryId: 'wetland', text: 'All water animals breathe only through gills.', isTrue: false },
      { id: 'wetland_8', categoryId: 'wetland', text: 'Wetlands have no predators because water protects animals.', isTrue: false },
      { id: 'wetland_9', categoryId: 'wetland', text: 'Wetland animals never come onto land.', isTrue: false },
      { id: 'wetland_10', categoryId: 'wetland', text: 'Wetland animals cannot live in cold climates.', isTrue: false },

      { id: 'mountain_1', categoryId: 'mountain', text: 'Mountain animals often have strong legs for climbing and balance.', isTrue: true },
      { id: 'mountain_2', categoryId: 'mountain', text: 'Many mountain animals have thick fur or feathers to handle cold winds.', isTrue: true },
      { id: 'mountain_3', categoryId: 'mountain', text: 'Some mountain animals live at high elevations with less oxygen.', isTrue: true },
      { id: 'mountain_4', categoryId: 'mountain', text: 'Mountain animals may use rocky terrain for shelter and protection.', isTrue: true },
      { id: 'mountain_5', categoryId: 'mountain', text: 'Many mountain animals are skilled at moving on steep slopes.', isTrue: true },
      { id: 'mountain_6', categoryId: 'mountain', text: 'Mountain animals cannot survive in snow.', isTrue: false },
      { id: 'mountain_7', categoryId: 'mountain', text: 'Mountain animals only eat fish found in the ocean.', isTrue: false },
      { id: 'mountain_8', categoryId: 'mountain', text: 'Mountain animals never hide because there are no predators in mountains.', isTrue: false },
      { id: 'mountain_9', categoryId: 'mountain', text: 'All mountain animals are slow and cannot jump.', isTrue: false },
      { id: 'mountain_10', categoryId: 'mountain', text: 'Mountain animals can only live in warm tropical mountains.', isTrue: false },

      { id: 'ocean_1', categoryId: 'ocean', text: 'Many ocean animals use camouflage to blend with the water or seafloor.', isTrue: true },
      { id: 'ocean_2', categoryId: 'ocean', text: 'Some ocean animals migrate long distances.', isTrue: true },
      { id: 'ocean_3', categoryId: 'ocean', text: 'Many ocean animals live in groups for protection or hunting.', isTrue: true },
      { id: 'ocean_4', categoryId: 'ocean', text: 'Ocean animals can live at different depths, from shallow water to deep sea.', isTrue: true },
      { id: 'ocean_5', categoryId: 'ocean', text: 'Some ocean animals use sound to communicate or navigate.', isTrue: true },
      { id: 'ocean_6', categoryId: 'ocean', text: 'All ocean animals are fish.', isTrue: false },
      { id: 'ocean_7', categoryId: 'ocean', text: 'Ocean animals cannot survive in cold water.', isTrue: false },
      { id: 'ocean_8', categoryId: 'ocean', text: 'Ocean animals never sleep.', isTrue: false },
      { id: 'ocean_9', categoryId: 'ocean', text: 'Ocean animals do not need food because they absorb energy from water.', isTrue: false },
      { id: 'ocean_10', categoryId: 'ocean', text: 'Ocean animals cannot be predators.', isTrue: false },

      { id: 'insects_1', categoryId: 'insects', text: 'Many insects have exoskeletons that protect their bodies.', isTrue: true },
      { id: 'insects_2', categoryId: 'insects', text: 'Some small creatures use mimicry to look dangerous or unappetizing.', isTrue: true },
      { id: 'insects_3', categoryId: 'insects', text: 'Insects can play important roles in pollination and ecosystems.', isTrue: true },
      { id: 'insects_4', categoryId: 'insects', text: 'Many small creatures rely on hiding to avoid predators.', isTrue: true },
      { id: 'insects_5', categoryId: 'insects', text: 'Some insects go through metamorphosis as they grow.', isTrue: true },
      { id: 'insects_6', categoryId: 'insects', text: 'All insects are harmful to humans.', isTrue: false },
      { id: 'insects_7', categoryId: 'insects', text: 'Insects do not need oxygen to survive.', isTrue: false },
      { id: 'insects_8', categoryId: 'insects', text: 'Small creatures cannot communicate in any way.', isTrue: false },
      { id: 'insects_9', categoryId: 'insects', text: 'Insects can only live in hot climates.', isTrue: false },
      { id: 'insects_10', categoryId: 'insects', text: 'All insects have the same diet and eat the same foods.', isTrue: false },
    ],
    []
  );

  const [coins, setCoins] = useState<number>(0);
  const [activeSkin, setActiveSkin] = useState<SkinId>('buffalo');

  const [round, setRound] = useState<StatementItem[]>([]);
  const [questionIndex, setQuestionIndex] = useState<number>(0);

  const [lives, setLives] = useState<number>(2);
  const [correctCount, setCorrectCount] = useState<number>(0);

  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);

  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<null | boolean>(null);

  const [isExitModalOpen, setIsExitModalOpen] = useState<boolean>(false);
  const [resultModalState, setResultModalState] = useState<null | 'win' | 'lose'>(null);

  const finishedRef = useRef(false);

  const fadeAnimation = useRef(new Animated.Value(0)).current;
  const slideAnimation = useRef(new Animated.Value(10)).current;

  const playEnterAnimation = useCallback(() => {
    fadeAnimation.setValue(0);
    slideAnimation.setValue(10);
    Animated.parallel([
      Animated.timing(fadeAnimation, {
        toValue: 1,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnimation, {
        toValue: 0,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnimation, slideAnimation]);

  const topOffset = Math.max(safeAreaInsets.top, 0) + (isTinyDevice ? 2 : 8);
  const panelHorizontalPadding = isTinyDevice ? 10 : 14;

  const categoryImageWidth = clampNumber(width * (isTinyDevice ? 0.2 : 0.22), isTinyDevice ? 62 : 70, 110);
  const categoryImageHeight = Math.round(categoryImageWidth * 0.9);

  const cardWidth = clampNumber(width * 0.92, 300, 560);
  const questionMinimumHeight = isTinyDevice ? 110 : isSmallDevice ? 130 : 160;

  const skinImageWidth = clampNumber(width * (isTinyDevice ? 0.2 : 0.22), 70, 110);
  const skinImageHeight = Math.round(skinImageWidth * 1.15);

  const answerButtonWidth = clampNumber(width * 0.42, 145, 230);
  const answerButtonHeight = Math.round(answerButtonWidth * (isTinyDevice ? 0.34 : 0.38));

  const resultButtonWidth = clampNumber(width * 0.52, isTinyDevice ? 170 : 190, 260);
  const resultButtonHeight = Math.round(resultButtonWidth * 0.34);

  const modalWidth = clampNumber(width * 0.88, 290, 460);

  const persistCoins = useCallback(async (nextCoins: number) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY_COINS, String(nextCoins));
    } catch {}
  }, []);

  const readCoins = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY_COINS);
      const value = stored ? Number(stored) : 0;
      return Number.isFinite(value) ? value : 0;
    } catch {
      return 0;
    }
  }, []);

  const readActiveSkin = useCallback(async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY_ACTIVE_SKIN);
      const skin = (stored as SkinId) || 'buffalo';
      return skin;
    } catch {
      return 'buffalo' as SkinId;
    }
  }, []);

  const unlockAchievements = useCallback(
    async (finalResult: 'win' | 'lose', finalCorrect: number, finalLives: number, roundBestStreak: number) => {
      const currentAchievements = await readAchievements();
      const nextAchievements = { ...currentAchievements };

      if (finalCorrect >= 1) nextAchievements.first_steps = true;
      if (roundBestStreak >= 5) nextAchievements.true_streak = true;
      if (finalResult === 'win' && finalLives === 1) nextAchievements.survivor = true;
      if (finalResult === 'win' && finalCorrect >= 10) nextAchievements.champion = true;

      const changed =
        nextAchievements.first_steps !== currentAchievements.first_steps ||
        nextAchievements.true_streak !== currentAchievements.true_streak ||
        nextAchievements.survivor !== currentAchievements.survivor ||
        nextAchievements.champion !== currentAchievements.champion;

      if (changed) {
        await writeAchievements(nextAchievements);
      }
    },
    []
  );

  const finishLose = useCallback(async () => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const reward = correctCount;
    const nextCoins = coins + reward;

    setCoins(nextCoins);
    await persistCoins(nextCoins);
    await unlockAchievements('lose', correctCount, lives, bestStreak);

    setResultModalState('lose');
  }, [bestStreak, coins, correctCount, lives, persistCoins, unlockAchievements]);

  const finishWin = useCallback(async () => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    const skinBonus = skinMetaMap[activeSkin].bonus;
    const reward = correctCount + skinBonus;
    const nextCoins = coins + reward;

    setCoins(nextCoins);
    await persistCoins(nextCoins);
    await unlockAchievements('win', correctCount, lives, bestStreak);

    setResultModalState('win');
  }, [activeSkin, bestStreak, coins, correctCount, lives, persistCoins, skinMetaMap, unlockAchievements]);

  const startNewRound = useCallback(
    async (skinOverride?: SkinId) => {
      const skinId = skinOverride ?? activeSkin;
      const skinMeta = skinMetaMap[skinId];

      finishedRef.current = false;

      setLives(skinMeta.lives);
      setCorrectCount(0);
      setQuestionIndex(0);
      setSelectedAnswer(null);
      setIsLocked(false);
      setResultModalState(null);

      setStreak(0);
      setBestStreak(0);

      const picked = pickRandomItems(statements, 10);
      setRound(picked);

      playEnterAnimation();
    },
    [activeSkin, playEnterAnimation, skinMetaMap, statements]
  );

  useEffect(() => {
    (async () => {
      const loadedCoins = await readCoins();
      const loadedSkin = await readActiveSkin();

      setCoins(loadedCoins);
      setActiveSkin(loadedSkin);

      await startNewRound(loadedSkin);
    })();
  }, [readCoins, readActiveSkin, startNewRound]);

  useEffect(() => {
    if (round.length > 0) {
      playEnterAnimation();
    }
  }, [questionIndex, round.length, playEnterAnimation]);

  const currentStatement = round[questionIndex];

  const trueIsCorrect = currentStatement ? currentStatement.isTrue === true : false;
  const falseIsCorrect = currentStatement ? currentStatement.isTrue === false : false;

  const trueButtonState = useMemo(() => {
    if (selectedAnswer === null) return 'idle';
    if (selectedAnswer === true && trueIsCorrect) return 'correct';
    if (selectedAnswer === true && !trueIsCorrect) return 'wrong';
    if (selectedAnswer === false && trueIsCorrect) return 'correct';
    return 'idle';
  }, [selectedAnswer, trueIsCorrect]);

  const falseButtonState = useMemo(() => {
    if (selectedAnswer === null) return 'idle';
    if (selectedAnswer === false && falseIsCorrect) return 'correct';
    if (selectedAnswer === false && !falseIsCorrect) return 'wrong';
    if (selectedAnswer === true && falseIsCorrect) return 'correct';
    return 'idle';
  }, [selectedAnswer, falseIsCorrect]);

  const goNextQuestionOrFinish = useCallback(async () => {
    if (lives <= 0) {
      await finishLose();
      return;
    }

    if (questionIndex >= 9) {
      await finishWin();
      return;
    }

    setQuestionIndex((prev) => prev + 1);
    setSelectedAnswer(null);
    setIsLocked(false);
  }, [finishLose, finishWin, lives, questionIndex]);

  const onAnswer = useCallback(
    (answer: boolean) => {
      if (!currentStatement) return;
      if (isLocked) return;
      if (finishedRef.current) return;

      setIsLocked(true);
      setSelectedAnswer(answer);

      const isCorrect = answer === currentStatement.isTrue;

      if (isCorrect) {
        setCorrectCount((prev) => prev + 1);

        setStreak((prev) => {
          const next = prev + 1;
          setBestStreak((best) => (next > best ? next : best));
          return next;
        });

        setTimeout(() => {
          goNextQuestionOrFinish();
        }, 520);

        return;
      }

      let nextLives = lives - 1;
      if (nextLives < 0) nextLives = 0;

      setLives(nextLives);
      setStreak(0);

      if (nextLives <= 0) {
        finishLose();
        return;
      }

      setTimeout(() => {
        goNextQuestionOrFinish();
      }, 520);
    },
    [currentStatement, finishLose, goNextQuestionOrFinish, isLocked, lives]
  );

  const onBackPress = useCallback(() => {
    setIsExitModalOpen(true);
  }, []);

  const exitToMenu = useCallback(() => {
    setIsExitModalOpen(false);
    navigation.navigate('Menu');
  }, [navigation]);

  const onRestart = useCallback(async () => {
    const loadedCoins = await readCoins();
    setCoins(loadedCoins);
    await startNewRound();
  }, [readCoins, startNewRound]);

  const onMenuFromResult = useCallback(async () => {
    setResultModalState(null);
    navigation.navigate('Menu');
  }, [navigation]);

  const maxLives = skinMetaMap[activeSkin].lives;
  const skinImage = skinMetaMap[activeSkin].img;

  const categoryImage = currentStatement ? categoryImageMap[currentStatement.categoryId] : null;

  const questionFontSize = isTinyDevice ? 15 : isSmallDevice ? 16 : 18;
  const questionLineHeight = isTinyDevice ? 20 : isSmallDevice ? 22 : 24;

  return (
    <ImageBackground source={BACKGROUND_IMAGE} style={styles.background} resizeMode="cover">
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={[styles.topBar, { paddingTop: topOffset, paddingHorizontal: panelHorizontalPadding }]}>
          <View style={styles.livesRow}>
            {Array.from({ length: maxLives }).map((_, index) => {
              const alive = index < lives;
              return (
                <Image
                  key={`life_${index}`}
                  source={ICON_HEART}
                  style={[
                    styles.heart,
                    {
                      opacity: alive ? 1 : 0.18,
                      width: isTinyDevice ? 20 : 22,
                      height: isTinyDevice ? 20 : 22,
                    },
                  ]}
                  resizeMode="contain"
                />
              );
            })}
          </View>

          <View style={styles.coinsRow}>
            <Image
              source={ICON_COIN}
              style={{ width: isTinyDevice ? 22 : 24, height: isTinyDevice ? 22 : 24 }}
              resizeMode="contain"
            />
            <Text style={[styles.coinText, { fontSize: isTinyDevice ? 16 : 18 }]}>x {coins}</Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: panelHorizontalPadding, marginTop: isTinyDevice ? 6 : 8 }}>
          <Pressable
            onPress={onBackPress}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.85 : 1,
                alignSelf: 'flex-start',
              },
            ]}
          >
            <Text style={[styles.backText, { fontSize: isTinyDevice ? 13 : 14 }]}>Back to menu</Text>
          </Pressable>
        </View>

        <View style={styles.center}>
          <Animated.View style={{ opacity: fadeAnimation, transform: [{ translateY: slideAnimation }] }}>
            {categoryImage ? (
              <View style={{ alignItems: 'center', marginBottom: isTinyDevice ? 6 : 10 }}>
                <Image
                  source={categoryImage}
                  style={{ width: categoryImageWidth, height: categoryImageHeight }}
                  resizeMode="contain"
                />
              </View>
            ) : null}

            <View
              style={[
                styles.questionCard,
                {
                  width: cardWidth,
                  minHeight: questionMinimumHeight,
                  paddingVertical: isTinyDevice ? 10 : 12,
                },
              ]}
            >
              <Text style={[styles.progress, { fontSize: isTinyDevice ? 11 : 13 }]}>{questionIndex + 1}/10</Text>

              <Text style={[styles.questionText, { fontSize: questionFontSize, lineHeight: questionLineHeight }]}>
                {currentStatement?.text ?? 'Loading...'}
              </Text>
            </View>
          </Animated.View>

          <View style={{ height: isTinyDevice ? 8 : 14 }} />

          <Image source={skinImage} style={{ width: skinImageWidth, height: skinImageHeight }} resizeMode="contain" />

          <View style={{ height: isTinyDevice ? 8 : 14 }} />

          <View style={[styles.answersRow, { gap: isTinyDevice ? 10 : 14 }]}>
            <AnswerButton
              label="True"
              state={trueButtonState}
              disabled={isLocked || resultModalState !== null}
              width={answerButtonWidth}
              height={answerButtonHeight}
              onPress={() => onAnswer(true)}
              isTiny={isTinyDevice}
            />
            <AnswerButton
              label="False"
              state={falseButtonState}
              disabled={isLocked || resultModalState !== null}
              width={answerButtonWidth}
              height={answerButtonHeight}
              onPress={() => onAnswer(false)}
              isTiny={isTinyDevice}
            />
          </View>
        </View>

        <Modal
          visible={isExitModalOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setIsExitModalOpen(false)}
        >
          <View style={styles.modalOverlay}>
            <View
              style={[
                styles.exitBox,
                {
                  width: clampNumber(width * 0.86, 280, 420),
                  padding: isTinyDevice ? 14 : 16,
                },
              ]}
            >
              <Text style={[styles.exitTitle, { fontSize: isTinyDevice ? 15 : 16 }]}>
                Are you sure you want to exit?
              </Text>

              <View style={{ height: isTinyDevice ? 10 : 14 }} />

              <View style={[styles.exitButtonsRow, { gap: isTinyDevice ? 10 : 12 }]}>
                <Pressable
                  onPress={() => setIsExitModalOpen(false)}
                  style={({ pressed }) => [
                    styles.exitButton,
                    { opacity: pressed ? 0.85 : 1, paddingVertical: isTinyDevice ? 10 : 12 },
                  ]}
                >
                  <Text style={styles.exitButtonText}>Cancel</Text>
                </Pressable>

                <Pressable
                  onPress={exitToMenu}
                  style={({ pressed }) => [
                    styles.exitButtonDanger,
                    { opacity: pressed ? 0.85 : 1, paddingVertical: isTinyDevice ? 10 : 12 },
                  ]}
                >
                  <Text style={styles.exitButtonText}>Exit</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>

        <Modal visible={resultModalState !== null} transparent animationType="fade" onRequestClose={() => {}}>
          <View style={styles.modalOverlay}>
            <View style={[styles.resultBox, { width: modalWidth, padding: isTinyDevice ? 14 : 16 }]}>
              {resultModalState === 'win' ? (
                <>
                  <Text style={[styles.resultTitle, { fontSize: isTinyDevice ? 17 : 18 }]}>You won this round!</Text>
                  <Text style={[styles.resultSubtitle, { fontSize: isTinyDevice ? 13 : 14 }]}>
                    Great focus. Keep going and boost your score!
                  </Text>

                  <View style={{ height: isTinyDevice ? 10 : 12 }} />

                  <Text style={[styles.resultMeta, { fontSize: isTinyDevice ? 13 : 14 }]}>
                    Correct answers: <Text style={styles.resultMetaStrong}>{correctCount}</Text>
                  </Text>
                  <Text style={[styles.resultMeta, { fontSize: isTinyDevice ? 13 : 14 }]}>
                    Skin bonus: <Text style={styles.resultMetaStrong}>+{skinMetaMap[activeSkin].bonus}</Text>
                  </Text>
                </>
              ) : (
                <>
                  <Text style={[styles.resultTitle, { fontSize: isTinyDevice ? 17 : 18 }]}>You lost this round.</Text>
                  <Text style={[styles.resultSubtitle, { fontSize: isTinyDevice ? 13 : 14 }]}>
                    Try again and beat your score!
                  </Text>

                  <View style={{ height: isTinyDevice ? 10 : 12 }} />

                  <Text style={[styles.resultMeta, { fontSize: isTinyDevice ? 13 : 14 }]}>
                    Correct answers: <Text style={styles.resultMetaStrong}>{correctCount}</Text>
                  </Text>
                </>
              )}

              <View style={{ height: isTinyDevice ? 14 : 18 }} />

              <Pressable onPress={onRestart} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
                <ImageBackground
                  source={BUTTON_CONTAINER_IMAGE}
                  resizeMode="contain"
                  style={[styles.resultButtonContainer, { width: resultButtonWidth, height: resultButtonHeight }]}
                >
                  <View style={styles.resultButtonCenterFill}>
                    <Text style={[styles.resultButtonText, { fontSize: isTinyDevice ? 16 : 18 }]}>Restart</Text>
                  </View>
                </ImageBackground>
              </Pressable>

              <View style={{ height: isTinyDevice ? 10 : 12 }} />

              <Pressable onPress={onMenuFromResult} style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}>
                <ImageBackground
                  source={BUTTON_CONTAINER_IMAGE}
                  resizeMode="contain"
                  style={[styles.resultButtonContainer, { width: resultButtonWidth, height: resultButtonHeight }]}
                >
                  <View style={styles.resultButtonCenterFill}>
                    <Text style={[styles.resultButtonText, { fontSize: isTinyDevice ? 16 : 18 }]}>Menu</Text>
                  </View>
                </ImageBackground>
              </Pressable>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, backgroundColor: '#000' },
  safeArea: { flex: 1 },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  livesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  heart: {
    width: 22,
    height: 22,
  },

  coinsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  coinText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 18,
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },

  backText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 14,
    opacity: 0.95,
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },

  questionCard: {
    backgroundColor: 'rgba(40,25,15,0.72)',
    borderWidth: 2,
    borderColor: 'rgba(255,200,90,0.75)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 10 },
  },

  progress: {
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '800',
    marginBottom: 6,
    textAlign: 'center',
  },

  questionText: {
    color: '#fff',
    fontWeight: '900',
    textAlign: 'center',
  },

  answersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },

  exitBox: {
    backgroundColor: 'rgba(35,20,12,0.94)',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,200,90,0.75)',
    padding: 16,
  },

  exitTitle: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 16,
    textAlign: 'center',
  },

  exitButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },

  exitButton: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },

  exitButtonDanger: {
    flex: 1,
    backgroundColor: 'rgba(220,60,60,0.85)',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },

  exitButtonText: {
    color: '#fff',
    fontWeight: '900',
  },

  resultBox: {
    backgroundColor: 'rgba(35,20,12,0.94)',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,200,90,0.75)',
    padding: 16,
    alignItems: 'center',
  },

  resultTitle: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 18,
    textAlign: 'center',
  },

  resultSubtitle: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.86)',
    fontWeight: '700',
    textAlign: 'center',
  },

  resultMeta: {
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '800',
    textAlign: 'center',
  },

  resultMetaStrong: {
    color: '#fff',
    fontWeight: '900',
  },

  resultButtonContainer: {
    alignItems: 'stretch',
    justifyContent: 'center',
  },

  resultButtonCenterFill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: Platform.OS === 'android' ? 1 : 0,
  },

  resultButtonText: {
    color: '#1A0F00',
    fontWeight: '900',
    fontSize: 18,
    textAlign: 'center',
    includeFontPadding: false,
  },
});
