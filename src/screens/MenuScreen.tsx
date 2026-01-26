import React, { useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ImageBackground,
  useWindowDimensions,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Menu'>;

const BG = require('../assets/background2.png');
const LOGO = require('../assets/logo.png');
const BTN = require('../assets/menu_button.png');

type BtnItem = { key: string; label: string; onPress: () => void };

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function MenuScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isSmall = height < 700 || width < 360;
  const logoW = clamp(width * 0.78, 280, 440);
  const logoH = Math.round(logoW * 0.84);
  const btnW = clamp(width * (isSmall ? 0.100 : 0.98), 310, 420);
  const btnH = Math.round(btnW * (isSmall ? 0.265 : 0.25));
  const gap = isSmall ? 10 : 12;

  const topPad = Math.max(10, insets.top * 0.35);
  const bottomPad = Math.max(16, insets.bottom * 0.55);

  const items: BtnItem[] = useMemo(
    () => [
      { key: 'play', label: 'Play', onPress: () => navigation.navigate('GamePlay') },
      { key: 'skins', label: 'Skins', onPress: () => navigation.navigate('Skins') },
      { key: 'ach', label: 'Achievements', onPress: () => navigation.navigate('Achievements') },
      { key: 'set', label: 'Settings', onPress: () => navigation.navigate('Settings') },
    ],
    [navigation]
  );
  const logoFade = useRef(new Animated.Value(0)).current;
  const logoY = useRef(new Animated.Value(14)).current;
  const logoScale = useRef(new Animated.Value(0.96)).current;

  const btnAnim = useRef(items.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(logoFade, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(logoY, {
        toValue: 0,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start(() => {
      Animated.stagger(
        100,
        btnAnim.map((v) =>
          Animated.timing(v, {
            toValue: 1,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          })
        )
      ).start();
    });
  }, [btnAnim, logoFade, logoScale, logoY]);

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={[styles.content, { paddingTop: topPad, paddingBottom: bottomPad }]}>
          <Animated.View
            style={[
              styles.logoWrap,
              {
                opacity: logoFade,
                transform: [{ translateY: logoY }, { scale: logoScale }],
              },
            ]}
          >
            <Image source={LOGO} resizeMode="contain" style={{ width: logoW, height: logoH }} />
          </Animated.View>

          <View style={[styles.btnStack, { gap }]}>
            {items.map((it, i) => {
              const opacity = btnAnim[i];
              const translateY = btnAnim[i].interpolate({
                inputRange: [0, 1],
                outputRange: [10, 0],
              });
              const scale = btnAnim[i].interpolate({
                inputRange: [0, 1],
                outputRange: [0.975, 1],
              });

              return (
                <Animated.View
                  key={it.key}
                  style={{ opacity, transform: [{ translateY }, { scale }] }}
                >
                  <Pressable
                    onPress={it.onPress}
                    style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.988 : 1 }] }]}
                    accessibilityRole="button"
                  >
                    <ImageBackground
                      source={BTN}
                      resizeMode="contain"
                      style={[styles.btnFrame, { width: btnW, height: btnH }]}
                    >
                      <Text
                        style={[
                          styles.btnText,
                          { fontSize: isSmall ? 18 : 20 },
                        ]}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        minimumFontScale={0.85}
                      >
                        {it.label}
                      </Text>
                    </ImageBackground>
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#000' },
  safe: { flex: 1 },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  logoWrap: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginTop: 2,
    marginBottom: 4,
  },

  btnStack: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },

  btnFrame: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnText: {
    color: '#FFFFFF',
    fontWeight: '800',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
    paddingHorizontal: 12,

  },
});
