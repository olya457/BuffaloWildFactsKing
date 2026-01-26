import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  Pressable,
  Modal,
  Share,
  Switch,
  useWindowDimensions,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

const BG = require('../assets/background2.png');
const LOGO = require('../assets/logo.png');

const SETTINGS_FRAME = require('../assets/settings_frame.png');
const ABOUT_FRAME = require('../assets/about_frame.png');

const ICON_INFO = require('../assets/icon_info.png');
const ICON_SHARE = require('../assets/icon_share.png');
const ICON_CLOSE = require('../assets/icon_close.png');
const BTN_CONTAINER = require('../assets/button_container.png');

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function SettingsScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isSmall = height < 700 || width < 360;
  const isTiny = height < 640 || width < 350;

  const logoW = clamp(width * (isTiny ? 0.56 : isSmall ? 0.6 : 0.64), 190, 340);
  const logoH = Math.round(logoW * 0.75);

  const frameW = clamp(width * 0.94, 320, 520);
  const frameRatio = isTiny ? 0.9 : isSmall ? 0.94 : 0.98;
  const frameH = Math.round(frameW * frameRatio);

  const aboutW = clamp(width * 0.94, 320, 560);
  const aboutH = clamp(
    Math.round(aboutW * (isTiny ? 1.22 : isSmall ? 1.18 : 1.14)),
    Math.round(height * 0.6),
    Math.round(height * 0.76)
  );

  const INNER_PAD = isTiny ? 16 : 20;
  const FRAME_INSET = isTiny ? 52 : isSmall ? 58 : 64;

  const menuBtnW = clamp(width * 0.72, 260, 420);
  const menuBtnH = Math.round(menuBtnW * (isTiny ? 0.24 : 0.22));

  const [notifications, setNotifications] = useState(true);
  const [vibration, setVibration] = useState(true);
  const [aboutOpen, setAboutOpen] = useState(false);

  const aboutText = useMemo(
    () =>
      `Buffalo WildFacts King is a simple True or False quiz app focused on animal facts.

Each round gives you 10 random statements, and your goal is to choose the correct answer before you run out of lives.

Earn coins for correct answers, unlock new animal skins, and collect achievements as you improve your results.`,
    []
  );

  const onShare = async () => {
    try {
      await Share.share({
        message: 'Buffalo WildFacts King — a quick True/False animal facts quiz.',
      });
    } catch {}
  };

  const topPad = Math.max(10, insets.top * 0.35);
  const bottomPad = Math.max(10, insets.bottom * 0.35);

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={{ paddingTop: topPad }}>
          <View style={styles.logoWrap}>
            <Image source={LOGO} resizeMode="contain" style={{ width: logoW, height: logoH }} />
          </View>
        </View>

        <View style={[styles.center, { paddingBottom: bottomPad }]}>
          <View style={{ alignItems: 'center', transform: [{ translateY: -30 }] }}>
            <View style={{ width: frameW, height: frameH }}>
              <ImageBackground source={SETTINGS_FRAME} resizeMode="contain" style={styles.frameBg}>
                <View
                  style={[
                    styles.contentArea,
                    {
                      left: FRAME_INSET,
                      right: FRAME_INSET,
                      top: FRAME_INSET,
                      bottom: FRAME_INSET,
                      padding: INNER_PAD,
                    },
                  ]}
                >
                  <Text style={[styles.title, { fontSize: isTiny ? 18 : isSmall ? 20 : 22 }]}>
                    Settings
                  </Text>

                  <View style={{ height: isTiny ? 14 : isSmall ? 18 : 22 }} />

                  <View style={styles.row}>
                    <Text style={[styles.label, { fontSize: isTiny ? 14 : 16 }]}>Notifications</Text>
                    <Switch
                      value={notifications}
                      onValueChange={setNotifications}
                      trackColor={{
                        false: 'rgba(255,255,255,0.18)',
                        true: 'rgba(255,180,60,0.55)',
                      }}
                      thumbColor={Platform.OS === 'android' ? '#fff' : undefined}
                    />
                  </View>

                  <View style={{ height: isTiny ? 12 : 16 }} />

                  <View style={styles.row}>
                    <Text style={[styles.label, { fontSize: isTiny ? 14 : 16 }]}>Vibration</Text>
                    <Switch
                      value={vibration}
                      onValueChange={setVibration}
                      trackColor={{
                        false: 'rgba(255,255,255,0.18)',
                        true: 'rgba(255,180,60,0.55)',
                      }}
                      thumbColor={Platform.OS === 'android' ? '#fff' : undefined}
                    />
                  </View>

                  <View style={{ height: isTiny ? 12 : 16 }} />

                  <View style={styles.row}>
                    <Text style={[styles.label, { fontSize: isTiny ? 14 : 16 }]}>About App</Text>
                    <Pressable
                      onPress={() => setAboutOpen(true)}
                      hitSlop={10}
                      style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}
                    >
                      <Image source={ICON_INFO} style={{ width: 26, height: 26 }} resizeMode="contain" />
                    </Pressable>
                  </View>

                  <View style={styles.shareWrap}>
                    <Pressable
                      onPress={onShare}
                      hitSlop={10}
                      style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.96 : 1 }] }]}
                    >
                      <Image source={ICON_SHARE} style={{ width: 28, height: 28 }} resizeMode="contain" />
                    </Pressable>
                  </View>
                </View>
              </ImageBackground>
            </View>

            <Pressable
              onPress={() => navigation.navigate('Menu')}
              style={({ pressed }) => [
                { marginTop: isTiny ? 14 : 16, transform: [{ scale: pressed ? 0.985 : 1 }] },
              ]}
              accessibilityRole="button"
            >
              <ImageBackground
                source={BTN_CONTAINER}
                resizeMode="contain"
                style={[styles.menuBtn, { width: menuBtnW, height: menuBtnH }]}
              >
                <Text style={[styles.menuBtnText, { fontSize: isTiny ? 18 : 20 }]}>Menu</Text>
              </ImageBackground>
            </Pressable>
          </View>
        </View>

        <Modal visible={aboutOpen} transparent animationType="fade" onRequestClose={() => setAboutOpen(false)}>
          <View style={styles.modalOverlay}>
            <View style={{ transform: [{ translateY: -30 }] }}>
              <View style={{ width: aboutW, height: aboutH }}>
                <ImageBackground source={ABOUT_FRAME} resizeMode="contain" style={styles.frameBg}>
                  <View
                    style={[
                      styles.contentArea,
                      {
                        left: FRAME_INSET,
                        right: FRAME_INSET,
                        top: FRAME_INSET,
                        bottom: FRAME_INSET,
                        padding: INNER_PAD,
                      },
                    ]}
                  >
                    <View style={styles.modalTopRow}>
                      <View style={{ width: 26 }} />
                      <Text style={[styles.modalTitle, { fontSize: isTiny ? 17 : 19 }]}>About App</Text>
                      <Pressable onPress={() => setAboutOpen(false)} hitSlop={10}>
                        <Image source={ICON_CLOSE} style={{ width: 22, height: 22 }} resizeMode="contain" />
                      </Pressable>
                    </View>

                    <View style={{ height: 10 }} />

                    <ScrollView
                      style={{ flex: 1, width: '100%' }}
                      contentContainerStyle={{ paddingBottom: 8 }}
                      showsVerticalScrollIndicator={false}
                    >
                      <Text
                        style={[
                          styles.modalBody,
                          { fontSize: isTiny ? 12.5 : 13.5, lineHeight: isTiny ? 18 : 20 },
                        ]}
                      >
                        {aboutText}
                      </Text>
                    </ScrollView>
                  </View>
                </ImageBackground>
              </View>

              <Pressable
                onPress={() => {
                  setAboutOpen(false);
                  navigation.navigate('Menu');
                }}
                style={({ pressed }) => [
                  {
                    marginTop: isTiny ? 14 : 16,
                    alignSelf: 'center',
                    transform: [{ scale: pressed ? 0.985 : 1 }],
                  },
                ]}
                accessibilityRole="button"
              >
                <ImageBackground
                  source={BTN_CONTAINER}
                  resizeMode="contain"
                  style={[styles.menuBtn, { width: menuBtnW, height: menuBtnH }]}
                >
                  <Text style={[styles.menuBtnText, { fontSize: isTiny ? 18 : 20 }]}>Menu</Text>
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
  bg: { flex: 1, backgroundColor: '#000' },
  safe: { flex: 1 },

  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginBottom: 6,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  frameBg: { flex: 1 },

  contentArea: {
    position: 'absolute',
  },

  title: {
    color: '#fff',
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },

  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  label: {
    color: '#fff',
    fontWeight: '700',
  },

  shareWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 2,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },

  modalTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  modalTitle: {
    color: '#fff',
    fontWeight: '900',
    textAlign: 'center',
    flex: 1,
  },

  modalBody: {
    color: 'rgba(255,255,255,0.88)',
    textAlign: 'center',
  },

  menuBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuBtnText: {
    color: '#FFFFFF',
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.55)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
});
