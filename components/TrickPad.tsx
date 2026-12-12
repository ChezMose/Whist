import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, LayoutChangeEvent } from 'react-native';
import { Colors } from '../constants/theme';

const COLUMNS = 5;
const MIN_ROWS = 3;
const GAP = 6;
/** Widest a button may be, relative to its height. */
const MAX_ASPECT = 1.25;

interface Props {
  /** The value entered earlier, shown in the accent color. Null when none is known. */
  value: number | null;
  /** Highest value shown; the buttons above it are not displayed. */
  max: number;
  /**
   * Highest value the pad may ever show during the game. It sets the number of
   * rows, so the pad keeps the same size on every step.
   */
  limit: number;
  /** Values that are displayed but cannot be chosen. */
  isRejected?: (v: number) => boolean;
  onSelect: (v: number) => void;
  accessibilityLabel?: string;
}

/**
 * The count selector: one button per value from 0 to max, five per row. It
 * fills the space it is given with buttons that are square or slightly wider
 * than high.
 */
export default function TrickPad({
  value, max, limit, isRejected, onSelect, accessibilityLabel,
}: Props) {
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  const rows = Math.max(MIN_ROWS, Math.ceil((limit + 1) / COLUMNS));

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize({ width, height });
  };

  let btnW = 0;
  let btnH = 0;
  if (size) {
    const colW = (size.width - GAP * (COLUMNS - 1)) / COLUMNS;
    const rowH = (size.height - GAP * (rows - 1)) / rows;
    btnH = Math.max(0, Math.min(rowH, colW));
    btnW = Math.max(0, Math.min(colW, btnH * MAX_ASPECT));
  }

  const values = Array.from({ length: Math.max(0, max + 1) }, (_, i) => i);
  const lines: number[][] = [];
  for (let i = 0; i < values.length; i += COLUMNS) lines.push(values.slice(i, i + COLUMNS));

  return (
    <View style={styles.container} onLayout={onLayout} accessibilityLabel={accessibilityLabel}>
      {size && (
        <View style={{ width: btnW * COLUMNS + GAP * (COLUMNS - 1), height: btnH * rows + GAP * (rows - 1), gap: GAP }}>
          {lines.map((line, r) => (
            <View key={r} style={[styles.line, { gap: GAP }]}>
              {line.map((v) => {
                const rejected = isRejected?.(v) ?? false;
                const active = !rejected && v === value;
                return (
                  <Pressable
                    key={v}
                    style={[
                      styles.btn,
                      { width: btnW, height: btnH },
                      active && styles.btnActive,
                      rejected && styles.btnRejected,
                    ]}
                    onPress={() => onSelect(v)}
                    disabled={rejected}
                    accessibilityRole="button"
                    accessibilityLabel={String(v)}
                    accessibilityState={{ disabled: rejected, selected: active }}
                  >
                    <Text
                      style={[
                        styles.btnTxt,
                        { fontSize: Math.round(btnH * 0.42) },
                        active && styles.btnTxtActive,
                        rejected && styles.btnTxtRejected,
                      ]}
                    >
                      {v}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
  line: { flexDirection: 'row' },
  btn: {
    borderRadius: 12, backgroundColor: Colors.surfaceHigh,
    alignItems: 'center', justifyContent: 'center',
  },
  btnActive: { backgroundColor: Colors.accent },
  btnRejected: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
  btnTxt: { fontWeight: 'bold', color: Colors.textPrimary },
  btnTxtActive: { color: '#000' },
  btnTxtRejected: { color: Colors.textDisabled },
});
