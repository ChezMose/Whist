import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';
import TrickPad from './TrickPad';

interface Props {
  /** Player color for the card border and the heading. */
  color?: string;
  /** State area: a label and its value, e.g. "Tricks remaining" / 3. Empty when omitted. */
  state?: { label: string; value: number | string };
  heading: string;
  details?: string;
  prompt: string;
  /** The value entered earlier, highlighted on the pad. Null when none is known. */
  value: number | null;
  onSelect: (v: number) => void;
  /** Highest value shown on the pad. */
  max: number;
  /** Highest value the pad may show during the game; it sets the pad's size. */
  limit: number;
  /** Values shown greyed, which cannot be chosen. */
  isRejected?: (v: number) => boolean;
  padLabel: string;
}

/**
 * The Content of the step page template: one card split into three areas of
 * fixed height (state 20%, instruction 30%, entry the rest), so the count
 * selector keeps the same place and size from one step to the next.
 */
export default function StepCard({
  color, state, heading, details, prompt,
  value, onSelect, max, limit, isRejected, padLabel,
}: Props) {
  return (
    <View style={[styles.card, color ? { borderColor: color } : null]}>
      <View style={styles.stateArea}>
        {state && (
          <>
            <Text style={styles.stateLabel}>{state.label}</Text>
            <Text style={styles.stateValue}>{state.value}</Text>
          </>
        )}
      </View>

      <View style={styles.instructionArea}>
        <Text style={[styles.heading, color ? { color } : null]} numberOfLines={1}>
          {heading}
        </Text>
        {details ? <Text style={styles.details}>{details}</Text> : null}
        <Text style={styles.prompt}>{prompt}</Text>
      </View>

      <View style={styles.entryArea}>
        <TrickPad
          value={value}
          onSelect={onSelect}
          max={max}
          limit={limit}
          isRejected={isRejected}
          accessibilityLabel={padLabel}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1, backgroundColor: Colors.surface, borderRadius: 16,
    borderLeftWidth: 6, borderColor: Colors.border, paddingHorizontal: 16, paddingVertical: 16,
  },
  stateArea: { height: '20%', alignItems: 'center', justifyContent: 'center', gap: 2 },
  stateLabel: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center' },
  stateValue: { fontSize: 32, fontWeight: 'bold', color: Colors.textPrimary, textAlign: 'center' },
  instructionArea: { height: '30%', alignItems: 'center', justifyContent: 'center', gap: 8 },
  heading: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: Colors.textPrimary },
  details: { fontSize: 18, color: Colors.textSecondary, textAlign: 'center' },
  prompt: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center' },
  entryArea: { flex: 1 },
});
