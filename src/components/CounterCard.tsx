import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Colors from '../constants/colors';
import Spacing, { BorderRadius, FontSize, FontWeight } from '../constants/spacing';
import Strings from '../constants/strings';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface CounterCardProps {
  /** The current counter value to display. */
  count: number;
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

const CounterCard: React.FC<CounterCardProps> = ({ count }) => {
  const isZero = count === 0;

  return (
    <View style={styles.card}>
      {/* Label */}
      <Text style={styles.label}>{Strings.home.cardLabel}</Text>

      {/* Counter number */}
      <Text style={[styles.number, isZero && styles.numberZero]}>
        {count}
      </Text>

      {/* Contextual hint */}
      <Text style={styles.hint}>
        {isZero
          ? Strings.home.hintZero
          : Strings.home.hintActive(count)}
      </Text>

      {/* Decorative accent bar */}
      <View style={styles.accentBar} />
    </View>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    width: '100%',
    // Shadow (iOS)
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.09,
    shadowRadius: 16,
    // Shadow (Android)
    elevation: 5,
    overflow: 'hidden',
    position: 'relative',
  },

  label: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold as any,
    color: Colors.textMuted,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },

  number: {
    fontSize: 88,
    fontWeight: FontWeight.extrabold as any,
    color: Colors.primary,
    lineHeight: 96,
    marginBottom: Spacing.xs,
  },

  numberZero: {
    color: Colors.textMuted,
  },

  hint: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontStyle: 'italic',
    marginTop: Spacing.xs,
  },

  // Decorative left-side accent bar
  accentBar: {
    position: 'absolute',
    left: 0,
    top: Spacing.xl,
    bottom: Spacing.xl,
    width: 4,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
  },
});

export default CounterCard;
