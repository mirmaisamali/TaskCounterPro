import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import CounterCard from '../components/CounterCard';
import Colors from '../constants/colors';
import Spacing, { FontSize, FontWeight } from '../constants/spacing';
import Strings from '../constants/strings';
import { decrement, increment, reset } from '../utils/helpers';

// ─────────────────────────────────────────────────────────────────────────────
// Screen
// ─────────────────────────────────────────────────────────────────────────────

const HomeScreen: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <Text style={styles.screenTitle}>{Strings.home.screenTitle}</Text>
          <View style={styles.pill}>
            <Text style={styles.pillText}>{Strings.app.name}</Text>
          </View>
        </View>

        {/* ── Counter Card ── */}
        <View style={styles.cardWrapper}>
          <CounterCard count={count} />
        </View>

        {/* ── + / − Buttons ── */}
        <View style={styles.actionRow}>
          <Button
            title={Strings.buttons.decrement}
            color={Colors.decrement}
            lightColor={Colors.decrementLight}
            variant="ghost"
            size="icon"
            onPress={() => setCount(decrement)}
            disabled={count === 0}
          />
          <Button
            title={Strings.buttons.increment}
            color={Colors.increment}
            size="icon"
            onPress={() => setCount(increment)}
          />
        </View>

        {/* ── Reset ── */}
        <View style={styles.resetWrapper}>
          <Button
            title={Strings.buttons.reset}
            color={Colors.reset}
            lightColor={Colors.resetLight}
            variant="outline"
            size="md"
            onPress={() => setCount(reset())}
            disabled={count === 0}
          />
        </View>

      </View>
    </SafeAreaView>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
  },

  // Header
  header: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  screenTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.extrabold as any,
    color: Colors.textPrimary,
    letterSpacing: -0.4,
  },
  pill: {
    backgroundColor: Colors.primaryLight,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: 999,
  },
  pillText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold as any,
    color: Colors.primary,
    letterSpacing: 0.3,
  },

  // Counter card
  cardWrapper: {
    width: '100%',
    marginBottom: Spacing.xxl,
  },

  // + / − row
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.xl,
    marginBottom: Spacing.lg,
  },

  // Reset button
  resetWrapper: {
    marginTop: Spacing.sm,
  },
});

export default HomeScreen;
