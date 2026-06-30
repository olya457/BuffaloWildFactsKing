import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  Pressable,
  ScrollView,
  SafeAreaView,
  Dimensions,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type CrosswordItem = {
  clue: string;
  answer: string; 
};

type AnimalItem = {
  id: string;
  title: string;
  image: any;
  habitat: string;
  facts: string[];
  crossword: CrosswordItem[]; 
};

const BG = require('../assets/background2.png');

const IMG_BISON = require('../assets/animal_bison.png');
const IMG_LYNX = require('../assets/animal_lynx.png');
const IMG_MOOSE = require('../assets/animal_moose.png');
const IMG_WOLF = require('../assets/animal_wolf.png');
const IMG_POLAR = require('../assets/animal_polar_bear.png');
const IMG_BEAVER = require('../assets/animal_beaver.png');
const IMG_CARIBOU = require('../assets/animal_caribou.png');
const IMG_OWL = require('../assets/animal_snowy_owl.png');
const IMG_FOX = require('../assets/animal_red_fox.png');
const IMG_GRIZZLY = require('../assets/animal_grizzly_bear.png');

const { width: W, height: H } = Dimensions.get('window');
const isSmall = H < 700 || W < 360;
const CONTENT_W = Math.min(W - 24, 560);

export default function AnimalIndexCanadaScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const animals: AnimalItem[] = useMemo(
    () => [
      {
        id: 'bison',
        title: 'Plains Bison',
        image: IMG_BISON,
        habitat: 'Canadian prairies, grasslands, protected reserves',
        facts: [
          'One of the largest land animals in North America',
          'Can weigh over 900 kg',
          'Thick fur helps survive extreme cold',
          'Moves in groups for protection',
          'Symbol of strength and resilience',
        ],
        crossword: [
          { clue: 'Open grasslands of Canada', answer: 'PRAIRIES' },
          { clue: 'Thick coat that helps in cold', answer: 'FUR' },
          { clue: 'Moves in a protective group', answer: 'HERD' },
          { clue: 'Can weigh over 900 (unit)', answer: 'KILOGRAMS' },
          { clue: 'Animal known for strength', answer: 'BISON' },
        ],
      },
      {
        id: 'lynx',
        title: 'Canada Lynx',
        image: IMG_LYNX,
        habitat: 'Boreal forests, northern woodland areas',
        facts: [
          'Large paws act like snowshoes',
          'Active mostly at night',
          'Feeds mainly on snowshoe hares',
          'Excellent climber',
          'Quiet and elusive by nature',
        ],
        crossword: [
          { clue: 'Northern woodland habitat', answer: 'FORESTS' },
          { clue: 'Large feet help on snow', answer: 'PAWS' },
          { clue: 'Mostly active at this time', answer: 'NIGHT' },
          { clue: 'Main prey animal', answer: 'HARES' },
          { clue: 'Hard to see; very ____', answer: 'ELUSIVE' },
        ],
      },
      {
        id: 'moose',
        title: 'Moose',
        image: IMG_MOOSE,
        habitat: 'Wetlands, forests, lakesides',
        facts: [
          'Largest member of the deer family',
          'Strong swimmer, can dive underwater',
          'Antlers can span over 1.5 meters',
          'Solitary for most of the year',
          'Uses sense of smell more than vision',
        ],
        crossword: [
          { clue: 'Lives near lakes and marshes', answer: 'WETLANDS' },
          { clue: 'Deer family member with big ____', answer: 'ANTLERS' },
          { clue: 'Can swim and even ____ underwater', answer: 'DIVE' },
          { clue: 'Often lives ____ most of the year', answer: 'SOLITARY' },
          { clue: 'Relies strongly on this sense', answer: 'SMELL' },
        ],
      },
      {
        id: 'wolf',
        title: 'Gray Wolf',
        image: IMG_WOLF,
        habitat: 'Forests, tundra, remote wilderness',
        facts: [
          'Highly social animals',
          'Communicate through vocal sounds and body signals',
          'Can travel long distances daily',
          'Play a key role in ecosystem balance',
          'Strong family bonds',
        ],
        crossword: [
          { clue: 'Lives in a family ____', answer: 'PACK' },
          { clue: 'They are very ____ animals', answer: 'SOCIAL' },
          { clue: 'Long-distance movement each day', answer: 'TRAVEL' },
          { clue: 'Helps keep nature in ____', answer: 'BALANCE' },
          { clue: 'Uses sound and body ____', answer: 'SIGNALS' },
        ],
      },
      {
        id: 'polar',
        title: 'Polar Bear',
        image: IMG_POLAR,
        habitat: 'Arctic coastlines, sea ice',
        facts: [
          'Thick fat layer insulates from cold',
          'Fur appears white but is transparent',
          'Excellent swimmers',
          'Relies on sea ice for movement',
          'Mostly solitary',
        ],
        crossword: [
          { clue: 'Cold northern region', answer: 'ARCTIC' },
          { clue: 'Moves across sea ____', answer: 'ICE' },
          { clue: 'Insulating fat layer', answer: 'BLUBBER' },
          { clue: 'Fur looks white but is ____', answer: 'TRANSPARENT' },
          { clue: 'Usually lives ____', answer: 'SOLITARY' },
        ],
      },
      {
        id: 'beaver',
        title: 'North American Beaver',
        image: IMG_BEAVER,
        habitat: 'Rivers, lakes, wetlands',
        facts: [
          'National symbol of Canada',
          'Builds dams using wood and mud',
          'Alters water flow naturally',
          'Strong front teeth grow continuously',
          'Active mainly at dusk',
        ],
        crossword: [
          { clue: 'Canada national ____', answer: 'SYMBOL' },
          { clue: 'Builds a ____ in water', answer: 'DAM' },
          { clue: 'Uses wood and ____', answer: 'MUD' },
          { clue: 'Front teeth are very ____', answer: 'STRONG' },
          { clue: 'Active at this time of day', answer: 'DUSK' },
        ],
      },
      {
        id: 'caribou',
        title: 'Caribou',
        image: IMG_CARIBOU,
        habitat: 'Tundra, northern forests',
        facts: [
          'Both males and females grow antlers',
          'Known for seasonal migration',
          'Hooves adapt to snow and ice',
          'Travels in large groups',
          'Important to northern ecosystems',
        ],
        crossword: [
          { clue: 'Cold open region', answer: 'TUNDRA' },
          { clue: 'Moves seasonally: ____', answer: 'MIGRATION' },
          { clue: 'Both sexes grow these', answer: 'ANTLERS' },
          { clue: 'Feet adapted for snow: ____', answer: 'HOOVES' },
          { clue: 'Travels in a ____', answer: 'GROUP' },
        ],
      },
      {
        id: 'owl',
        title: 'Snowy Owl',
        image: IMG_OWL,
        habitat: 'Arctic tundra, open fields',
        facts: [
          'Thick feathers cover even the legs',
          'Active during daylight hours',
          'Excellent long-distance vision',
          'Silent flight helps hunting',
          'Nests directly on the ground',
        ],
        crossword: [
          { clue: 'White bird of the far north', answer: 'SNOWY' },
          { clue: 'Active during ____', answer: 'DAYLIGHT' },
          { clue: 'Very sharp long-distance ____', answer: 'VISION' },
          { clue: 'Silent ____ helps hunting', answer: 'FLIGHT' },
          { clue: 'Nests on the ____', answer: 'GROUND' },
        ],
      },
      {
        id: 'fox',
        title: 'Red Fox',
        image: IMG_FOX,
        habitat: 'Forests, grasslands, urban edges',
        facts: [
          'Highly adaptable species',
          'Uses sound to locate prey under snow',
          'Excellent memory of food locations',
          'Mostly active at night',
          'Communicates with various vocal sounds',
        ],
        crossword: [
          { clue: 'Can live near towns: urban ____', answer: 'EDGES' },
          { clue: 'Very able to adjust: ____', answer: 'ADAPTABLE' },
          { clue: 'Active mostly at ____', answer: 'NIGHT' },
          { clue: 'Uses ____ to find prey under snow', answer: 'SOUND' },
          { clue: 'Remembers food ____', answer: 'LOCATIONS' },
        ],
      },
      {
        id: 'grizzly',
        title: 'Grizzly Bear',
        image: IMG_GRIZZLY,
        habitat: 'Mountains, forests, river valleys',
        facts: [
          'Strong sense of smell',
          'Seasonal eating patterns',
          'Can run faster than humans for short distances',
          'Thick fur protects from cold',
          'Prefers remote areas',
        ],
        crossword: [
          { clue: 'Lives in mountains and ____', answer: 'FORESTS' },
          { clue: 'Very strong sense of ____', answer: 'SMELL' },
          { clue: 'Thick coat called ____', answer: 'FUR' },
          { clue: 'Prefers ____ places', answer: 'REMOTE' },
          { clue: 'Can run very fast for short ____', answer: 'DISTANCES' },
        ],
      },
    ],
    []
  );

  const [selected, setSelected] = useState<AnimalItem | null>(null);

  const handleMenu = () => {
    navigation.navigate('Menu');
  };

  return (
    <ImageBackground source={BG} style={styles.bg} resizeMode="cover">
      <View style={styles.overlay} />
      <SafeAreaView style={styles.safe}>
        {selected ? (
          <DetailView item={selected} onBack={() => setSelected(null)} onMenu={handleMenu} />
        ) : (
          <ListView animals={animals} onSelect={setSelected} onMenu={handleMenu} />
        )}
      </SafeAreaView>
    </ImageBackground>
  );
}


function ListView({
  animals,
  onSelect,
  onMenu,
}: {
  animals: AnimalItem[];
  onSelect: (a: AnimalItem) => void;
  onMenu: () => void;
}) {
  return (
    <View style={styles.container}>
      <TopBar title="Canadian Wildlife" subtitle="Animal Reference" leftLabel="MENU" onLeft={onMenu} />

      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {animals.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => onSelect(item)}
            style={({ pressed }) => [styles.card, pressed && { opacity: 0.92 }]}
          >
            <Image source={item.image} style={styles.cardImg} />
            <View style={styles.cardTextWrap}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.cardSub} numberOfLines={1}>
                Open facts & crossword
              </Text>
            </View>
            <Text style={styles.chev}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}


function DetailView({
  item,
  onBack,
  onMenu,
}: {
  item: AnimalItem;
  onBack: () => void;
  onMenu: () => void;
}) {
  const [tab, setTab] = useState<'facts' | 'crossword'>('facts');

  return (
    <View style={styles.container}>
      <TopBar
        title={item.title}
        subtitle={tab === 'facts' ? 'Wildlife facts' : 'Crossword'}
        leftLabel="BACK"
        onLeft={onBack}
        rightLabel="MENU"
        onRight={onMenu}
      />

      <ScrollView contentContainerStyle={styles.detailContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.imageWrap, { height: isSmall ? 220 : 320 }]}>
          <Image source={item.image} style={styles.detailImage} resizeMode="contain" />
        </View>

        <SegmentTabs tab={tab} setTab={setTab} />

        {tab === 'facts' ? (
          <>
            <View style={styles.infoBox}>
              <Text style={styles.habLabel}>Habitat</Text>
              <Text style={styles.habValue}>{item.habitat}</Text>
            </View>

            {item.facts.map((fact, idx) => (
              <View key={`${item.id}_fact_${idx}`} style={styles.factRow}>
                <View style={styles.factNumBadge}>
                  <Text style={styles.factNumText}>{idx + 1}</Text>
                </View>
                <Text style={styles.factText}>{fact}</Text>
              </View>
            ))}
          </>
        ) : (
    
          <StepCrossword key={`cw_${item.id}`} items={item.crossword} />
        )}

        <View style={{ height: 18 }} />
      </ScrollView>
    </View>
  );
}

function SegmentTabs({
  tab,
  setTab,
}: {
  tab: 'facts' | 'crossword';
  setTab: (t: 'facts' | 'crossword') => void;
}) {
  return (
    <View style={styles.segWrap}>
      <Pressable
        onPress={() => setTab('facts')}
        style={({ pressed }) => [
          styles.segBtn,
          tab === 'facts' && styles.segBtnActive,
          pressed && { opacity: 0.92 },
        ]}
      >
        <Text style={[styles.segText, tab === 'facts' && styles.segTextActive]}>Facts</Text>
      </Pressable>

      <Pressable
        onPress={() => setTab('crossword')}
        style={({ pressed }) => [
          styles.segBtn,
          tab === 'crossword' && styles.segBtnActive,
          pressed && { opacity: 0.92 },
        ]}
      >
        <Text style={[styles.segText, tab === 'crossword' && styles.segTextActive]}>
          Crossword
        </Text>
      </Pressable>
    </View>
  );
}

function StepCrossword({ items }: { items: CrosswordItem[] }) {
  const [index, setIndex] = useState(0);
  const [activeCol, setActiveCol] = useState(0);
  const [cells, setCells] = useState<string[]>(() =>
    Array.from({ length: items[0]?.answer.length ?? 0 }, () => '')
  );
  const [done, setDone] = useState(false);
  const [locked, setLocked] = useState(false);
  useEffect(() => {
    setIndex(0);
    setDone(false);
    setLocked(false);
    setActiveCol(0);
    setCells(Array.from({ length: items[0]?.answer.length ?? 0 }, () => ''));
  }, [items]);

  const current = items[index];
  const answer = current?.answer ?? '';
  const len = answer.length;

  const normalized = useMemo(() => cells.join('').trim().toUpperCase(), [cells]);
  const isCorrect = normalized === answer;

  useEffect(() => {
    if (!current) return;
    if (!isCorrect) return;

    setLocked(true);

    const t = setTimeout(() => {
      const nextIndex = index + 1;
      if (nextIndex >= items.length) {
        setDone(true);
        setLocked(false);
        return;
      }

      setIndex(nextIndex);
      setActiveCol(0);
      setCells(Array.from({ length: items[nextIndex].answer.length }, () => ''));
      setLocked(false);
    }, 420);

    return () => clearTimeout(t);
  }, [isCorrect, index, items, current]);

  const setCell = (c: number, ch: string) => {
    setCells((prev) => {
      const next = [...prev];
      next[c] = ch;
      return next;
    });
  };

  const moveNext = (c: number) => {
    if (c + 1 < len) setActiveCol(c + 1);
  };

  const movePrev = (c: number) => {
    if (c - 1 >= 0) setActiveCol(c - 1);
  };

  const clearAll = () => {
    setCells(Array.from({ length: len }, () => ''));
    setActiveCol(0);
  };

  const reveal = () => {
    setCells(answer.split(''));
    setActiveCol(Math.max(0, len - 1));
  };

  const handleKey = (key: string) => {
    if (!current) return;
    if (done) return;
    if (locked) return;

    if (key === '⌫') {
      const cur = cells[activeCol];
      if (cur) {
        setCell(activeCol, '');
      } else {
        movePrev(activeCol);
        const newCol = Math.max(0, activeCol - 1);
        setTimeout(() => setCell(newCol, ''), 0);
      }
      return;
    }

    if (key === 'CLR') {
      clearAll();
      return;
    }

    if (key === 'HINT') {
      reveal();
      return;
    }

    const ch = key.replace(/[^A-Z0-9]/g, '').slice(0, 1);
    if (!ch) return;

    setCell(activeCol, ch);
    moveNext(activeCol);
  };

  if (!current) return null;

  return (
    <View style={styles.crossWrap}>
      <View style={styles.stepHeader}>
        <Text style={styles.crossTitle}>Crossword</Text>
        <View style={styles.stepPill}>
          <Text style={styles.stepPillText}>{done ? 'DONE' : `${index + 1} / ${items.length}`}</Text>
        </View>
      </View>

      {done ? (
        <View style={styles.doneBox}>
          <Text style={styles.doneTitle}>All answers completed</Text>
          <Text style={styles.doneSub}>You can restart anytime.</Text>

          <View style={styles.doneBtnsRow}>
            <Pressable
              onPress={() => {
                setIndex(0);
                setDone(false);
                setLocked(false);
                setActiveCol(0);
                setCells(Array.from({ length: items[0].answer.length }, () => ''));
              }}
              style={({ pressed }) => [styles.doneBtn, pressed && { opacity: 0.92 }]}
            >
              <Text style={styles.doneBtnText}>RESTART</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <>
          <Text style={styles.stepClue}>
            {index + 1}. {current.clue}
          </Text>

          <View style={styles.cellsRowCenter}>
            {Array.from({ length: len }).map((_, c) => {
              const isActive = c === activeCol;
              const isSpace = answer[c] === ' ';
              const val = cells[c] ?? '';

              return (
                <Pressable
                  key={`step_cell_${index}_${c}`}
                  onPress={() => !locked && setActiveCol(c)}
                  style={[
                    styles.cwCell,
                    isActive && styles.cwCellActive,
                    isCorrect && styles.cwCellCorrect,
                    isSpace && styles.cwCellSpace,
                  ]}
                >
                  <Text style={styles.cwCellText}>{isSpace ? '' : val}</Text>
                </Pressable>
              );
            })}
          </View>

          {isCorrect ? (
            <Text style={styles.crossOk}>✓ correct — opening next…</Text>
          ) : (
            <View style={{ height: 14 }} />
          )}

          <MiniKeyboard onKey={handleKey} disabled={locked} />
        </>
      )}
    </View>
  );
}


function MiniKeyboard({ onKey, disabled }: { onKey: (k: string) => void; disabled?: boolean }) {
  const ROWS: string[][] = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  ];

  return (
    <View style={styles.kbWrap}>
      {ROWS.map((row, idx) => (
        <View key={`kb_${idx}`} style={styles.kbRow}>
          {row.map((k) => (
            <Pressable
              key={k}
              onPress={() => !disabled && onKey(k)}
              style={({ pressed }) => [
                styles.kbKey,
                disabled && { opacity: 0.55 },
                pressed && !disabled && { opacity: 0.9 },
              ]}
            >
              <Text style={styles.kbKeyText}>{k}</Text>
            </Pressable>
          ))}
        </View>
      ))}

      <View style={styles.kbRow}>
        <Pressable
          onPress={() => !disabled && onKey('HINT')}
          style={({ pressed }) => [
            styles.kbKeyWide,
            disabled && { opacity: 0.55 },
            pressed && !disabled && { opacity: 0.9 },
          ]}
        >
          <Text style={styles.kbKeyText}>HINT</Text>
        </Pressable>

        <Pressable
          onPress={() => !disabled && onKey('CLR')}
          style={({ pressed }) => [
            styles.kbKeyWide,
            disabled && { opacity: 0.55 },
            pressed && !disabled && { opacity: 0.9 },
          ]}
        >
          <Text style={styles.kbKeyText}>CLR</Text>
        </Pressable>

        <Pressable
          onPress={() => !disabled && onKey('⌫')}
          style={({ pressed }) => [
            styles.kbKeyWide,
            disabled && { opacity: 0.55 },
            pressed && !disabled && { opacity: 0.9 },
          ]}
        >
          <Text style={styles.kbKeyText}>⌫</Text>
        </Pressable>
      </View>
    </View>
  );
}


function TopBar({
  title,
  subtitle,
  leftLabel,
  onLeft,
  rightLabel,
  onRight,
}: {
  title: string;
  subtitle?: string;
  leftLabel: string;
  onLeft: () => void;
  rightLabel?: string;
  onRight?: () => void;
}) {
  return (
    <View style={styles.topBar}>
      <Pressable onPress={onLeft} style={({ pressed }) => [styles.topBtn, pressed && { opacity: 0.9 }]}>
        <Text style={styles.topBtnText}>{leftLabel}</Text>
      </Pressable>

      <View style={styles.topCenter}>
        <Text style={styles.topTitle} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.82}>
          {title}
        </Text>
        {!!subtitle && <Text style={styles.topSub} numberOfLines={1}>{subtitle}</Text>}
      </View>

      {rightLabel && onRight ? (
        <Pressable onPress={onRight} style={({ pressed }) => [styles.topBtn, pressed && { opacity: 0.9 }]}>
          <Text style={styles.topBtnText}>{rightLabel}</Text>
        </Pressable>
      ) : (
        <View style={{ width: isSmall ? 68 : 86 }} />
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  bg: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.22)' },
  safe: { flex: 1 },

  container: { flex: 1, alignItems: 'center', paddingTop: 6 },

  topBar: {
    width: CONTENT_W,
    paddingHorizontal: isSmall ? 10 : 14,
    paddingTop: Platform.OS === 'android' ? 28 : 8,
    paddingBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: isSmall ? 8 : 10,
  },
  topBtn: {
    width: isSmall ? 68 : 86,
    paddingVertical: isSmall ? 8 : 10,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBtnText: { color: '#fff', fontSize: isSmall ? 12 : 13, fontWeight: '800', letterSpacing: 0.4 },
  topCenter: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 },
  topTitle: { color: '#fff', fontSize: isSmall ? 16 : 18, fontWeight: '900' },
  topSub: { marginTop: 2, color: 'rgba(255,255,255,0.85)', fontSize: isSmall ? 11 : 12, fontWeight: '700' },

  listContent: { width: CONTENT_W, paddingHorizontal: 0, paddingBottom: 18 },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: isSmall ? 10 : 12,
    padding: isSmall ? 10 : 12,
    borderRadius: 18,
    marginBottom: isSmall ? 10 : 12,
    backgroundColor: 'rgba(0,0,0,0.32)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  cardImg: {
    width: isSmall ? 58 : 74,
    height: isSmall ? 58 : 74,
    borderRadius: isSmall ? 12 : 14,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  cardTextWrap: { flex: 1 },
  cardTitle: { color: '#fff', fontSize: isSmall ? 14 : 16, fontWeight: '900' },
  cardSub: { marginTop: 6, color: 'rgba(255,255,255,0.72)', fontSize: isSmall ? 11 : 12, fontWeight: '600' },
  chev: { color: 'rgba(255,255,255,0.8)', fontSize: isSmall ? 20 : 24, fontWeight: '900', marginLeft: 6 },

  detailContent: { width: CONTENT_W, paddingHorizontal: 0, paddingBottom: 18 },

  imageWrap: {
    width: '100%',
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  detailImage: { width: '92%', height: '92%' },

  segWrap: { flexDirection: 'row', gap: 10, paddingHorizontal: 0, marginBottom: 12 },
  segBtn: {
    flex: 1,
    height: isSmall ? 42 : 46,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  segBtnActive: { backgroundColor: 'rgba(255,255,255,0.10)', borderColor: 'rgba(255,255,255,0.22)' },
  segText: { color: 'rgba(255,255,255,0.82)', fontSize: isSmall ? 12.5 : 13, fontWeight: '900', letterSpacing: 0.2 },
  segTextActive: { color: '#FFFFFF' },

  infoBox: {
    padding: isSmall ? 12 : 14,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.30)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    marginBottom: 12,
  },
  habLabel: { color: 'rgba(255,255,255,0.92)', fontSize: isSmall ? 12 : 13, fontWeight: '900', marginBottom: 6 },
  habValue: { color: 'rgba(255,255,255,0.85)', fontSize: isSmall ? 12 : 13, fontWeight: '600', lineHeight: 18 },

  factRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
    paddingVertical: isSmall ? 9 : 10,
    paddingHorizontal: isSmall ? 10 : 12,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.28)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    marginBottom: isSmall ? 8 : 10,
  },
  factNumBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  factNumText: { color: '#fff', fontSize: 12, fontWeight: '900' },
  factText: { flex: 1, color: 'rgba(255,255,255,0.92)', fontSize: isSmall ? 12.5 : 13.5, fontWeight: '600', lineHeight: 18 },
  crossWrap: {
    padding: isSmall ? 12 : 14,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.30)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  stepHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 8 },
  stepPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  stepPillText: { color: '#fff', fontSize: isSmall ? 11.5 : 12, fontWeight: '900', letterSpacing: 0.3 },

  crossTitle: { color: '#fff', fontSize: isSmall ? 15 : 16, fontWeight: '900' },
  stepClue: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: isSmall ? 12.6 : 13.5,
    fontWeight: '800',
    lineHeight: 18,
    marginBottom: 10,
  },

  crossOk: { marginTop: 8, color: 'rgba(126,217,87,0.98)', fontSize: isSmall ? 11.5 : 12, fontWeight: '800' },
  cellsRowCenter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: isSmall ? 6 : 7,
    justifyContent: 'center',
  },
  cwCell: {
    width: isSmall ? 28 : 32,
    height: isSmall ? 28 : 32,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    backgroundColor: 'rgba(0,0,0,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cwCellActive: { borderColor: 'rgba(255,255,255,0.65)', backgroundColor: 'rgba(255,255,255,0.12)' },
  cwCellCorrect: { borderColor: 'rgba(126,217,87,0.95)' },
  cwCellSpace: { opacity: 0.35 },
  cwCellText: { color: '#fff', fontSize: isSmall ? 13 : 14, fontWeight: '900' },

  kbWrap: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.10)',
  },
  kbRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: isSmall ? 5 : 6,
    marginBottom: isSmall ? 5 : 6,
  },
  kbKey: {
    width: isSmall ? 26 : 28,
    height: isSmall ? 30 : 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kbKeyWide: {
    width: isSmall ? 70 : 78,
    height: isSmall ? 30 : 32,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  kbKeyText: { color: '#fff', fontSize: isSmall ? 11.5 : 12, fontWeight: '900', letterSpacing: 0.3 },
  doneBox: {
    padding: isSmall ? 12 : 14,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  doneTitle: { color: '#fff', fontSize: isSmall ? 14 : 15, fontWeight: '900' },
  doneSub: { marginTop: 6, color: 'rgba(255,255,255,0.78)', fontSize: isSmall ? 11.5 : 12, fontWeight: '700', lineHeight: 16 },
  doneBtnsRow: { marginTop: 12, flexDirection: 'row', gap: 10 },
  doneBtn: {
    flex: 1,
    height: isSmall ? 40 : 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: { color: '#fff', fontSize: isSmall ? 12 : 13, fontWeight: '900', letterSpacing: 0.3 },
});
