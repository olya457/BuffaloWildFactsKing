import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  Pressable,
  FlatList,
  useWindowDimensions,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const BG = require('../assets/background2.png');
const TEXT_FRAME = require('../assets/text_container.png');
const BTN_FRAME = require('../assets/button_container.png');
const ONB_1 = require('../assets/onboard1.png');
const ONB_2 = require('../assets/onboard2.png');
const ONB_3 = require('../assets/onboard3.png');
const ONB_4 = require('../assets/onboard4.png');

type Page = {
  id: string;
  title: string;
  body: string;
  hero: any;
  cta: string;
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function OnboardingScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<Page>>(null);

  const isSmall = height < 700 || width < 360;
  const frameW = clamp(width * 0.92, 300, 392);
  const frameH = Math.round(frameW * 0.54);

  const innerPadH = Math.round(frameW * 0.1);
  const innerPadTop = Math.round(frameH * 0.22);
  const innerPadBottom = Math.round(frameH * 0.16);

  const heroMaxH = Math.round(height * (isSmall ? 0.5 : 0.56));

  const btnW = clamp(width * 0.4, 150, 180);
  const btnH = Math.round(btnW * 0.36);

  const titleSize = isSmall ? 16 : 18;
  const bodySize = isSmall ? 12 : 13;

  const topGap = clamp(14 + insets.top * 0.15, 12, 22);
  const bottomGap = clamp(18 + insets.bottom * 0.35, 16, 28);

  const pages: Page[] = useMemo(
    () => [
      {
        id: '1',
        title: 'Welcome to Buffalo\nWildFacts King',
        body: 'Quick True or False questions\nabout animals.\nLearn something new in\nminutes.',
        hero: ONB_1,
        cta: 'Next',
      },
      {
        id: '2',
        title: 'How it works',
        body: 'Each round gives you 10\nrandom statements.\nChoose True or False before\nyou run out of lives.',
        hero: ONB_2,
        cta: 'Next',
      },
      {
        id: '3',
        title: 'Earn coins and\nunlock skins',
        body: 'Get coins for correct answers.\nWin the round to receive\nbonus coins from your active\nskin.',
        hero: ONB_3,
        cta: 'Next',
      },
      {
        id: '4',
        title: 'Collect achievements',
        body: 'Complete challenges and\nunlock rewards.\nTrack your progress and\nbuild your collection.',
        hero: ONB_4,
        cta: 'Start',
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const frameAnim = useRef(new Animated.Value(0)).current;
  const heroAnim = useRef(new Animated.Value(0)).current;
  const btnAnim = useRef(new Animated.Value(0)).current;

  const runEnter = useCallback(() => {
    frameAnim.setValue(0);
    heroAnim.setValue(0);
    btnAnim.setValue(0);

    Animated.sequence([
      Animated.timing(frameAnim, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(heroAnim, {
        toValue: 1,
        duration: 520,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(btnAnim, {
        toValue: 1,
        duration: 380,
        easing: Easing.out(Easing.back(1.4)),
        useNativeDriver: true,
      }),
    ]).start();
  }, [frameAnim, heroAnim, btnAnim]);

  useEffect(() => {
    runEnter();
  }, [index, runEnter]);
  const goNext = useCallback(() => {
    if (index < pages.length - 1) {
      const next = index + 1;
      setIndex(next);
      listRef.current?.scrollToIndex({ index: next, animated: true });
    } else {
      navigation.replace('Menu');
    }
  }, [index, pages.length, navigation]);

  const renderItem = ({ item }: { item: Page }) => {
    const frameStyle = {
      opacity: frameAnim,
      transform: [
        {
          translateY: frameAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 0],
          }),
        },
        {
          scale: frameAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.96, 1],
          }),
        },
      ],
    };

    const heroStyle = {
      opacity: heroAnim,
      transform: [
        {
          scale: heroAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.92, 1],
          }),
        },
      ],
    };

    const btnStyle = {
      opacity: btnAnim,
      transform: [
        {
          scale: btnAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.9, 1],
          }),
        },
      ],
    };

    return (
      <View style={[styles.page, { width }]}>
        <Animated.View style={[{ marginTop: topGap }, frameStyle]}>
          <ImageBackground source={TEXT_FRAME} resizeMode="contain" style={{ width: frameW, height: frameH }}>
            <View
              style={{
                width: '100%',
                height: '100%',
                paddingHorizontal: innerPadH,
                paddingTop: innerPadTop,
                paddingBottom: innerPadBottom,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={[styles.title, { fontSize: titleSize }]}>{item.title}</Text>
              <Text style={[styles.body, { fontSize: bodySize }]}>{item.body}</Text>
            </View>
          </ImageBackground>
        </Animated.View>

        <View style={[styles.heroWrap, { maxHeight: heroMaxH }]}>
          <Animated.View style={[styles.heroInner, heroStyle]}>
            <Image source={item.hero} resizeMode="contain" style={styles.hero} />
          </Animated.View>
        </View>

        <Pressable onPress={goNext} style={{ marginBottom: bottomGap }}>
          <Animated.View style={btnStyle}>
            <ImageBackground source={BTN_FRAME} resizeMode="contain" style={{ width: btnW, height: btnH }}>
              <View style={styles.btnInner}>
                <Text style={styles.btnText}>{item.cta}</Text>
              </View>
            </ImageBackground>
          </Animated.View>
        </Pressable>
      </View>
    );
  };

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe}>
        <FlatList
          ref={listRef}
          data={pages}
          renderItem={renderItem}
          keyExtractor={(i) => i.id}
          horizontal
          pagingEnabled
          scrollEnabled={false} 
          showsHorizontalScrollIndicator={false}
          getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  safe: { flex: 1 },

  page: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  title: {
    color: '#fff',
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 22,
  },
  body: {
    marginTop: 8,
    color: 'rgba(255,255,255,0.82)',
    textAlign: 'center',
    lineHeight: 16,
  },

  heroWrap: {
    width: '100%',
    flex: 1,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInner: {
    width: '100%',
    height: '100%',
  },
  hero: {
    width: '100%',
    height: '100%',
  },

  btnInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    color: '#1A0F00',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 0.4,
  },
});
