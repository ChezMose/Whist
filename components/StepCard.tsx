import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';
import Stepper from './Stepper';

interface Props {
  /** Player color for the card border and the heading. */
  color?: string;
  /** State area: a label and its value, e.g. "Tricks remaining" / 3. Empty when omitted. */
  state?: { label: string; value: number | string };
  heading: string;
  details?: string;
  prompt: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max: number;
  stepperLabel: string;
  /** Shown under the stepper when the value is not allowed. */
  warning?: string;
}

/**
 * The Content of the step page template: one card split into three areas of
 * fixed height (state 20%, instruction 30%, entry the rest), so the stepper
 * keeps the same place from one step to the next.
 */
export default function StepCard({
  color, state, heading, details, prompt,
  value, onChange, min, max, stepperLabel, warning,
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
        <Stepper
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          accessibilityLabel={stepperLabel}
        />
        {warning ? <Text style={styles.warning}>{warning}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1, backgroundColor: Colors.surface, borderRadius: 16,
    borderLeftWidth: 6, borderColor: Colors.border, paddingHorizontal: 24, paddingVertical: 16,
  },
  stateArea: { height: '20%', alignItems: 'center', justifyContent: 'center', gap: 2 },
  stateLabel: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center' },
  stateValue: { fontSize: 32, fontWeight: 'bold', color: Colors.textPrimary, textAlign: 'center' },
  instructionArea: { height: '30%', alignItems: 'center', justifyContent: 'center', gap: 8 },
  heading: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: Colors.textPrimary },
  details: { fontSize: 18, color: Colors.textSecondary, textAlign: 'center' },
  prompt: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center' },
  entryArea: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  warning: { fontSize: 14, color: Colors.danger, textAlign: 'center' },
});
