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
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Skins'>;

const BG = require('../assets/background2.png');
const SKIN_BUFFALO = require('../assets/skin_buffalo.png');
const SKIN_DEER = require('../assets/skin_deer.png');
const SKIN_LYNX = require('../assets/skin_lynx.png');
const SKIN_WOLF = require('../assets/skin_wolf.png');
const BTN = require('../assets/button_container.png');
const ICON_TICKET = require('../assets/icon_coin.png');

type SkinId = 'buffalo' | 'deer' | 'lynx' | 'wolf';
type SkinItem = { id: SkinId; title: string; image: any; price: number };

const KEY_COINS = 'BWFK_COINS';
const KEY_OWNED = 'BWFK_OWNED_SKINS';
const KEY_ACTIVE = 'BWFK_ACTIVE_SKIN';

export default function SkinsScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isTiny = height < 680;

  const skins: SkinItem[] = useMemo(() => [
    { id: 'buffalo', title: 'Buffalo', image: SKIN_BUFFALO, price: 0 },
    { id: 'deer', title: 'Deer', image: SKIN_DEER, price: 60 },
    { id: 'lynx', title: 'Lynx', image: SKIN_LYNX, price: 40 },
    { id: 'wolf', title: 'Wolf', image: SKIN_WOLF, price: 60 },
  ], []);

  const [coins, setCoins] = useState(0);
  const [owned, setOwned] = useState<Record<SkinId, boolean>>({ buffalo: true, deer: false, lynx: false, wolf: false });
  const [active, setActive] = useState<SkinId>('buffalo');
  const [index, setIndex] = useState(0);

  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.98)).current;

  const playEnter = useCallback(() => {
    fade.setValue(0);
    scale.setValue(0.98);
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start();
  }, [fade, scale]);

  useEffect(() => { playEnter(); }, [index, playEnter]);

  const loadState = useCallback(async () => {
    try {
      const [cStr, oStr, aStr] = await Promise.all([
        AsyncStorage.getItem(KEY_COINS),
        AsyncStorage.getItem(KEY_OWNED),
        AsyncStorage.getItem(KEY_ACTIVE),
      ]);
      const cNum = Number(cStr) || 0;
      const ownedArr = JSON.parse(oStr || '["buffalo"]');
      const safeActive = (aStr as SkinId) || 'buffalo';

      setCoins(cNum);
      setOwned({
        buffalo: true,
        deer: ownedArr.includes('deer'),
        lynx: ownedArr.includes('lynx'),
        wolf: ownedArr.includes('wolf'),
      });
      setActive(safeActive);
      setIndex(skins.findIndex(s => s.id === safeActive) || 0);
    } catch {}
  }, [skins]);

  useFocusEffect(useCallback(() => { loadState(); }, [loadState]));

  const current = skins[index];
  const isOwned = owned[current.id];
  const isActive = active === current.id;
  const cardW = Math.min(width * 0.75, 320); 
  const cardH = cardW * 1.1;
  const btnW = isTiny ? 180 : 210;

  const handleAction = async () => {
    if (isActive) {
      Alert.alert('Info', 'This skin is already active!');
      return;
    }

    if (isOwned) {
      setActive(current.id);
      await AsyncStorage.setItem(KEY_ACTIVE, current.id);
    } else {
      if (coins >= current.price) {
        const newCoins = coins - current.price;
        const nextOwned = { ...owned, [current.id]: true };
        setCoins(newCoins);
        setOwned(nextOwned);
        setActive(current.id);
        await Promise.all([
          AsyncStorage.setItem(KEY_COINS, String(newCoins)),
          AsyncStorage.setItem(KEY_OWNED, JSON.stringify(Object.keys(nextOwned).filter(k => nextOwned[k as SkinId]))),
          AsyncStorage.setItem(KEY_ACTIVE, current.id),
        ]);
      } else {
        Alert.alert('Shop', 'Not enough tickets!');
      }
    }
  };

  return (
    <ImageBackground source={BG} style={styles.bg}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>

        <View style={[styles.header, { top: insets.top + 10 }]}>
          <Image source={ICON_TICKET} style={styles.headerIcon} />
          <Text style={styles.headerText}>{coins}</Text>
        </View>

        <View style={styles.main}>
   
          <Animated.View style={{ opacity: fade, transform: [{ scale }] }}>
            <View style={{ width: cardW, height: cardH }}>
              <Image source={current.image} style={styles.img} resizeMode="contain" />
          
              {!isOwned && (
                <View style={[styles.priceTag, { bottom: 65, right: 45 }]}>
                  <Image source={ICON_TICKET} style={styles.tagIcon} />
                  <Text style={styles.tagText}>{current.price}</Text>
                </View>
              )}
            </View>
          </Animated.View>

          <View style={styles.arrows}>
            <Pressable onPress={() => setIndex(p => (p - 1 + skins.length) % skins.length)} style={styles.arrowBtn}>
              <Text style={styles.arrowTxt}>{'<'}</Text>
            </Pressable>
            <View style={{ width: 60 }} />
            <Pressable onPress={() => setIndex(p => (p + 1) % skins.length)} style={styles.arrowBtn}>
              <Text style={styles.arrowTxt}>{'>'}</Text>
            </Pressable>
          </View>

          <Pressable onPress={handleAction}>
            <ImageBackground source={BTN} style={{ width: btnW, height: btnW * 0.35 }} resizeMode="contain">
              <View style={styles.inner}>
                <Text style={styles.btnTxt}>{isActive ? 'ACTIVE' : isOwned ? 'SELECT' : 'UNLOCK'}</Text>
              </View>
            </ImageBackground>
          </Pressable>

          <Pressable onPress={() => navigation.navigate('Menu')} style={{ marginTop: 10 }}>
            <ImageBackground source={BTN} style={{ width: btnW * 0.75, height: btnW * 0.28 }} resizeMode="contain">
              <View style={styles.inner}>
                <Text style={styles.btnTxtSmall}>BACK</Text>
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
  header: { position: 'absolute', right: 20, flexDirection: 'row', alignItems: 'center' },
  headerIcon: { width: 22, height: 22, marginRight: 6 },
  headerText: { color: '#FFF', fontSize: 20, fontWeight: '900' },
  main: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  img: { width: '100%', height: '100%' },
  priceTag: { 
    position: 'absolute', 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0,0,0,0.7)', 
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFAA28'
  },
  tagIcon: { width: 14, height: 14, marginRight: 4 },
  tagText: { color: '#FFF', fontWeight: '900', fontSize: 14 },
  arrows: { flexDirection: 'row', marginVertical: 12 },
  arrowBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFAA28', justifyContent: 'center', alignItems: 'center' },
  arrowTxt: { fontSize: 22, fontWeight: 'bold', color: '#1A0F00' },
  inner: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingBottom: 2 },
  btnTxt: { color: '#1A0F00', fontWeight: '900', fontSize: 18 },
  btnTxtSmall: { color: '#1A0F00', fontWeight: '900', fontSize: 14 },
});