import React, { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, ImageBackground, View, useWindowDimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

const BG = require('../assets/background.png');

type Props = NativeStackScreenProps<RootStackParamList, 'Loader'>;

export default function LoaderScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const [ready, setReady] = useState(false);

  const webH = Math.round(Math.max(220, Math.min(height * 0.38, 340)));

  const html = useMemo(() => getLoaderHtml(), []);

  useEffect(() => {
    const t = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 3000);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>

        <View style={[styles.webWrap, { height: webH, width }]}>
          <WebView
            originWhitelist={['*']}
            source={{ html }}
            style={styles.web}
            onLoadEnd={() => setReady(true)}
            javaScriptEnabled
            domStorageEnabled
            scrollEnabled={false}
            bounces={false}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            containerStyle={styles.webContainer}
            androidLayerType={Platform.OS === 'android' ? 'hardware' : undefined}
          />
          <View pointerEvents="none" style={styles.bottomShade} />
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: '#000' },
  safe: { flex: 1 },

  webWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },

  webContainer: {
    backgroundColor: 'transparent',
  },
  web: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  bottomShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
});

function getLoaderHtml() {
  return `
<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    background: transparent;
    width: 100%;
    height: 100%;
    overflow: hidden;
    font-family: -apple-system, system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
  }

  .wrap{
    width: 100%;
    height: 100%;
    display:flex;
    align-items:center;
    justify-content:center;
  }

  .cluster{
    position: relative;
    width: min(240px, 62vw);
    height: min(80px, 18vw);
    display:flex;
    align-items:center;
    justify-content:center;
    gap: 10px;
    opacity: 0;
    transform: translateY(10px) scale(0.98);
    animation: appear 420ms ease-out forwards;
  }

  .ball{
    width: 16px;
    height: 16px;
    border-radius: 999px;
    box-shadow:
      0 10px 24px rgba(0,0,0,0.28),
      0 0 0 1px rgba(255,255,255,0.12) inset;
    transform: translateY(0px) scale(0.95);
    animation: breathe 1200ms ease-in-out infinite;
  }

  .cluster::before{
    content:"";
    position:absolute;
    inset:-10px;
    border-radius: 999px;
    pointer-events:none;
    animation: drift 1600ms ease-in-out infinite;
  }

  .ball:nth-child(1){ background:#2d4b63; animation-delay:0ms;   }
  .ball:nth-child(2){ background:#3f6f87; animation-delay:120ms; }
  .ball:nth-child(3){ background:#6b7f8a; animation-delay:240ms; }
  .ball:nth-child(4){ background:#7a6a6f; animation-delay:360ms; }
  .ball:nth-child(5){ background:#8c4a4a; animation-delay:480ms; }
  .ball:nth-child(6){ background:#b0423c; animation-delay:600ms; }
  .ball:nth-child(7){ background:#d24b3f; animation-delay:720ms; }

  .ball:nth-child(odd){ animation-name: breatheA; }
  .ball:nth-child(even){ animation-name: breatheB; }

  @keyframes appear{
    to { opacity: 1; transform: translateY(0px) scale(1); }
  }

  @keyframes drift{
    0%,100% { transform: translateX(0px) translateY(0px); }
    50% { transform: translateX(6px) translateY(-4px); }
  }

  @keyframes breatheA{
    0%,100% { transform: translateY(0px) scale(0.92); opacity: .70; }
    50%     { transform: translateY(-10px) scale(1.06); opacity: 1; }
  }

  @keyframes breatheB{
    0%,100% { transform: translateY(-2px) scale(0.94); opacity: .70; }
    50%     { transform: translateY(8px) scale(1.04); opacity: 1; }
  }

  @media (prefers-reduced-motion: reduce) {
    .cluster{ animation: none; opacity: 1; transform: none; }
    .ball{ animation: none; }
    .cluster::before{ animation: none; }
  }
</style>
</head>
<body>
  <div class="wrap">
    <div class="cluster">
      <div class="ball"></div>
      <div class="ball"></div>
      <div class="ball"></div>
      <div class="ball"></div>
      <div class="ball"></div>
      <div class="ball"></div>
      <div class="ball"></div>
    </div>
  </div>
</body>
</html>
`;
}
