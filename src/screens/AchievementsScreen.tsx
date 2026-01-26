import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  Pressable,
  useWindowDimensions,
  Animated,
  Easing,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Achievements'>;

const BG = require('../assets/background2.png');
const BTN = require('../assets/button_container.png');
const ICON_TICKET = require('../assets/icon_coin.png');
const TEXT_CONTAINER = require('../assets/achievement_frame.png');

const ACH_ICON_CHECK = require('../assets/ach_check.png');
const ACH_ICON_CROWN = require('../assets/ach_crown.png');
const ACH_ICON_HEART = require('../assets/ach_heart.png');
const ACH_ICON_TROPHY = require('../assets/ach_trophy.png');

const EMPTY_TROPHY = require('../assets/empty_trophy.png');

type AchId = 'first_steps' | 'true_streak' | 'survivor' | 'champion';

type AchItem = {
  id: AchId;
  title: string;
  desc: string;
  icon: any;
};

const KEY_COINS = 'BWFK_COINS';
const KEY_ACH = 'BWFK_ACHIEVEMENTS';

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function AchievementsScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isSmall = height < 720 || width < 360;
  const isTiny = height < 660 || width < 350;

  const achievements: AchItem[] = useMemo(
    () => [
      {
        id: 'first_steps',
        title: 'First Steps',
        desc: 'You answered your first questions correctly.',
        icon: ACH_ICON_CHECK,
      },
      {
        id: 'true_streak',
        title: 'True Streak',
        desc: 'You got five correct answers in a row.',
        icon: ACH_ICON_CROWN,
      },
      {
        id: 'survivor',
        title: 'Survivor',
        desc: 'You won with only one life left.',
        icon: ACH_ICON_HEART,
      },
      {
        id: 'champion',
        title: 'Champion',
        desc: 'You completed a round with zero mistakes.',
        icon: ACH_ICON_TROPHY,
      },
    ],
    []
  );

  const [coins, setCoins] = useState<number>(0);

  const [unlocked, setUnlocked] = useState<Record<AchId, boolean>>({
    first_steps: false,
    true_streak: false,
    survivor: false,
    champion: false,
  });

  const [activeDescId, setActiveDescId] = useState<AchId | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(10)).current;

  const playEnter = useCallback(() => {
    fade.setValue(0);
    rise.setValue(10);
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, rise]);

  const loadState = useCallback(async () => {
    try {
      const [cStr, aStr] = await Promise.all([
        AsyncStorage.getItem(KEY_COINS),
        AsyncStorage.getItem(KEY_ACH),
      ]);

      const cNum = cStr ? Number(cStr) : 0;
      setCoins(Number.isFinite(cNum) ? cNum : 0);

      let nextUnlocked: Record<AchId, boolean> = {
        first_steps: false,
        true_streak: false,
        survivor: false,
        champion: false,
      };

      if (aStr) {
        try {
          const parsed = JSON.parse(aStr) as Partial<Record<AchId, boolean>>;
          nextUnlocked = {
            first_steps: !!parsed.first_steps,
            true_streak: !!parsed.true_streak,
            survivor: !!parsed.survivor,
            champion: !!parsed.champion,
          };
        } catch {
        }
      }

      setUnlocked(nextUnlocked);
    } catch {
      setCoins(0);
      setUnlocked({
        first_steps: false,
        true_streak: false,
        survivor: false,
        champion: false,
      });
    }

    playEnter();
  }, [playEnter]);

  useEffect(() => {
    void loadState();
  }, [loadState]);
  useFocusEffect(
    useCallback(() => {
      void loadState();
      return undefined;
    }, [loadState])
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const showDescFor10Sec = useCallback((id: AchId) => {
    setActiveDescId(id);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    timerRef.current = setTimeout(() => {
      setActiveDescId(null);
      timerRef.current = null;
    }, 10_000);
  }, []);

  const topTicketOffset = Math.max(0, insets.top) + (isTiny ? 18 : 22);

  const gridTop = isTiny ? 80 : isSmall ? 105 : 120;
  const gridGap = isTiny ? 14 : isSmall ? 18 : 22;
  const tileSize = clamp(width * 0.38, isTiny ? 128 : 140, 190);
  const textBoxSize = Math.round(tileSize * (isTiny ? 0.94 : 0.92));
  const menuW = clamp(width * 0.5, 180, 250);
  const menuH = Math.round(menuW * 0.34);
  const menuLift = isTiny ? 40 : 30;

  const anyUnlocked = useMemo(() => {
    return unlocked.first_steps || unlocked.true_streak || unlocked.survivor || unlocked.champion;
  }, [unlocked]);

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={[styles.tickets, { top: topTicketOffset, right: 16 }]}>
          <Image source={ICON_TICKET} style={styles.ticketIcon} resizeMode="contain" />
          <Text style={[styles.ticketText, { fontSize: isTiny ? 16 : 18 }]}>x {coins}</Text>
        </View>

        <View style={styles.content}>
          <Animated.View style={{ opacity: fade, transform: [{ translateY: rise }] }}>
            {!anyUnlocked ? (
              <View style={[styles.emptyWrap, { paddingTop: gridTop }]}>
                <Text style={[styles.emptyTitle, { fontSize: isTiny ? 16 : 17 }]}>
                  No achievements yet.
                </Text>
                <Text style={[styles.emptySub, { fontSize: isTiny ? 14 : 15 }]}>
                  Complete rounds to unlock{'\n'}your first badges.
                </Text>

                <View style={{ height: isTiny ? 22 : 28 }} />

                <Image
                  source={EMPTY_TROPHY}
                  style={{
                    width: clamp(width * 0.5, 160, 230),
                    height: clamp(width * 0.5, 160, 230),
                  }}
                  resizeMode="contain"
                />
              </View>
            ) : (
              <View style={{ paddingTop: gridTop }}>
                <View style={[styles.grid, { gap: gridGap }]}>
                  {achievements.map((a) => {
                    const isOn = unlocked[a.id];
                    const showText = isOn && activeDescId === a.id;

                    return (
                      <Pressable
                        key={a.id}
                        onPress={() => {
                          if (!isOn) return;
                          showDescFor10Sec(a.id);
                        }}
                        style={({ pressed }) => [
                          {
                            width: tileSize,
                            height: tileSize,
                            opacity: pressed && isOn ? 0.88 : 1,
                          },
                        ]}
                      >
                        {!showText ? (
                          <Image
                            source={a.icon}
                            style={[styles.achImage, { opacity: isOn ? 1 : 0.22 }]}
                            resizeMode="contain"
                          />
                        ) : (
                          <View style={styles.textWrap}>
                            <ImageBackground
                              source={TEXT_CONTAINER}
                              resizeMode="contain"
                              style={[
                                styles.textBox,
                                {
                                  width: textBoxSize,
                                  height: textBoxSize,
                                  paddingHorizontal: 10, 
                                  paddingVertical: 10,  
                                },
                              ]}
                            >
                              <Text
                                numberOfLines={1}
                                style={[
                                  styles.descTitle,
                                  { fontSize: isTiny ? 12 : 13 },
                                ]}
                              >
                                {a.title}
                              </Text>

                              <Text
                                numberOfLines={4} 
                                style={[
                                  styles.descText,
                                  {
                                    fontSize: isTiny ? 10.5 : 11.5,
                                    lineHeight: isTiny ? 14 : 16,
                                  },
                                ]}
                              >
                                {a.desc}
                              </Text>
                            </ImageBackground>
                          </View>
                        )}
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}
          </Animated.View>
          <Pressable
            onPress={() => navigation.navigate('Menu')}
            style={({ pressed }) => [
              { transform: [{ scale: pressed ? 0.985 : 1 }], marginBottom: menuLift },
            ]}
          >
            <ImageBackground source={BTN} resizeMode="contain" style={{ width: menuW, height: menuH }}>
              <View style={styles.btnInner}>
                <Text style={[styles.btnText, { fontSize: isTiny ? 18 : 20 }]}>Menu</Text>
              </View>
            </ImageBackground>
          </Pressable>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#000' },
  safe: { flex: 1 },

  tickets: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  ticketIcon: { width: 26, height: 26 },
  ticketText: {
    marginLeft: 8,
    color: '#fff',
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 18,
  },

  emptyWrap: { alignItems: 'center', justifyContent: 'flex-start' },
  emptyTitle: { color: '#fff', fontWeight: '900', textAlign: 'center' },
  emptySub: {
    marginTop: 8,
    color: 'rgba(255,255,255,0.86)',
    fontWeight: '800',
    textAlign: 'center',
  },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },

  achImage: {
    width: '100%',
    height: '100%',
  },

  textWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  descTitle: {
    color: '#fff',
    fontWeight: '900',
    textAlign: 'center',
  },
  descText: {
    marginTop: 6,
    color: 'rgba(255,255,255,0.88)',
    fontWeight: '700',
    textAlign: 'center',
  },

  btnInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 2,
  },
  btnText: {
    color: '#1A0F00',
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: 'rgba(255,255,255,0.25)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    includeFontPadding: false,
    textAlignVertical: 'center',
    paddingTop: 2,
  },
});
