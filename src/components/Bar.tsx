import { View } from 'react-native';
import { Progress, ProgressFilledTrack } from '@/components/ui/progress';

/** Reading progress in the category's own colours. */
export function Bar({ value, total, color, label }: { value: number; total: number; color: string; label: string }) {
  const pct = total ? Math.min(100, (value / total) * 100) : 0;
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: total, now: value }}>
      <Progress value={pct} className="h-1.5" style={{ backgroundColor: color + '40' }}>
        <ProgressFilledTrack style={{ backgroundColor: color, width: `${pct}%` }} />
      </Progress>
    </View>
  );
}
