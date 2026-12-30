import * as Haptics from 'expo-haptics';
import { Bookmark, ChevronLeft, Undo2 } from 'lucide-react-native';
import { type Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  interpolate, type SharedValue, useAnimatedReaction, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { type Fact, getState, swipe, useT } from '@/lib/store';
import { useColors } from '@/lib/theme';
import { FactCard } from './FactCard';

type CardHandle = { fling: (dir: 1 | -1) => void };

function SwipeCard({ fact, lift, onDone, ref }: {
  fact: Fact;
  /** 0 while the card rests, 1 once it is gone; reveals the card below. */
  lift: SharedValue<number>;
  onDone: (save: boolean) => void;
  ref: Ref<CardHandle>;
}) {
  const t = useT();
  const { width } = useWindowDimensions();
  const reduced = useReducedMotion();
  const x = useSharedValue(0);
  const leaving = useSharedValue(false);
  useAnimatedReaction(() => Math.min(1, Math.abs(x.get()) / width), (v) => { lift.set(v); });

  const fling = (dir: 1 | -1) => {
    'worklet';
    if (leaving.get()) return;
    leaving.set(true);
    x.set(withTiming(dir * width * 1.3, { duration: reduced ? 0 : 220 }, () => scheduleOnRN(onDone, dir === 1)));
  };
  useImperativeHandle(ref, () => ({ fling }));

  const pan = Gesture.Pan()
    // Leaves vertical drags to the text, which scrolls.
    .activeOffsetX([-14, 14])
    .failOffsetY([-14, 14])
    .onUpdate((e) => {
      if (!leaving.get()) x.set(e.translationX);
    })
    .onEnd((e) => {
      const far = Math.abs(e.translationX) > width * 0.28;
      const fast = Math.abs(e.velocityX) > 800 && e.velocityX * e.translationX > 0;
      if (far || fast) fling(e.translationX > 0 ? 1 : -1);
      else x.set(withSpring(0, { damping: 18, stiffness: 180 }));
    });

  const card = useAnimatedStyle(() => ({
    transform: [{ translateX: x.get() }, { rotate: `${interpolate(x.get(), [-width, width], [-10, 10])}deg` }],
  }));
  const save = useAnimatedStyle(() => ({ opacity: interpolate(x.get(), [20, 100], [0, 1], 'clamp') }));
  const next = useAnimatedStyle(() => ({ opacity: interpolate(x.get(), [-100, -20], [1, 0], 'clamp') }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[{ position: 'absolute', inset: 0 }, card]}>
        <FactCard fact={fact} />
        <Animated.View pointerEvents="none" style={[{ position: 'absolute', top: 20, left: 20 }, save]}>
          <Text className="overflow-hidden rounded-full bg-white px-5 py-2 font-sans-bold text-xl text-black">{t('save')}</Text>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[{ position: 'absolute', top: 20, right: 20 }, next]}>
          <Text className="overflow-hidden rounded-full bg-black px-5 py-2 font-sans-bold text-xl text-white">{t('next')}</Text>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

/** Two cards deep: the top one is draggable, the one below is ready to read. */
export function SwipeDeck({ facts, onAdvance, onUndo }: {
  facts: Fact[];
  onAdvance: () => void;
  onUndo: () => void;
}) {
  const t = useT();
  const colors = useColors();
  const top = useRef<CardHandle>(null);
  const history = useRef<(() => void)[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const lift = useSharedValue(0);
  const under = useAnimatedStyle(() => ({ transform: [{ scale: interpolate(lift.get(), [0, 1], [0.94, 1]) }] }));
  const shade = useAnimatedStyle(() => ({ opacity: interpolate(lift.get(), [0, 1], [0.5, 0]) }));
  const [current, below] = facts;
  const id = current?.id;

  const done = useMemo(() => (save: boolean) => {
    if (!id) return;
    if (getState().prefs.haptics) {
      void Haptics.impactAsync(save ? Haptics.ImpactFeedbackStyle.Medium : Haptics.ImpactFeedbackStyle.Light);
    }
    history.current.push(swipe(id, save));
    setCanUndo(true);
    onAdvance();
  }, [id, onAdvance]);

  const undo = () => {
    const last = history.current.pop();
    if (!last) return;
    last();
    setCanUndo(history.current.length > 0);
    onUndo();
  };
  useEffect(() => () => { history.current = []; }, []);

  return (
    <View className="flex-1">
      <View className="mx-4 flex-1">
        {below && (
          <Animated.View key={below.id} style={[{ position: 'absolute', inset: 0 }, under]} importantForAccessibility="no-hide-descendants">
            <FactCard fact={below} />
            <Animated.View pointerEvents="none" className="rounded-3xl bg-black" style={[{ position: 'absolute', inset: 0 }, shade]} />
          </Animated.View>
        )}
        {current && <SwipeCard key={`top-${current.id}`} ref={top} lift={lift} fact={current} onDone={done} />}
      </View>
      <View className="flex-row items-center gap-3 px-4 pb-3 pt-4">
        <Pressable accessibilityRole="button" onPress={() => top.current?.fling(-1)}
          className="h-14 flex-1 flex-row items-center justify-center gap-2 rounded-full bg-secondary active:opacity-70">
          <ChevronLeft size={22} color={colors.fg} /><Text className="font-sans-bold text-xl text-foreground">{t('next')}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={t('undo')} disabled={!canUndo} onPress={undo}
          className="h-14 w-14 items-center justify-center rounded-full bg-secondary active:opacity-70 disabled:opacity-35">
          <Undo2 size={22} color={colors.fg} />
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => top.current?.fling(1)}
          className="h-14 flex-1 flex-row items-center justify-center gap-2 rounded-full bg-primary active:opacity-70">
          <Text className="font-sans-bold text-xl text-primary-foreground">{t('save')}</Text><Bookmark size={20} color={colors.onPrimary} />
        </Pressable>
      </View>
    </View>
  );
}
