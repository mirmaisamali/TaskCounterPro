import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import Colors from '../constants/colors';
import Spacing, { BorderRadius, FontSize, FontWeight } from '../constants/spacing';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type ButtonVariant = 'solid' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  /** Text label shown on the button. */
  title: string;
  /** Background / accent color (defaults to primary). */
  color?: string;
  /** Light tint used as background for outline/ghost variants. */
  lightColor?: string;
  /** Visual variant. */
  variant?: ButtonVariant;
  /** Size preset. */
  size?: ButtonSize;
  /** Whether the button is disabled. */
  disabled?: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

const Button: React.FC<ButtonProps> = ({
  title,
  color = Colors.primary,
  lightColor = Colors.primaryLight,
  variant = 'solid',
  size = 'md',
  disabled = false,
  onPress,
  ...rest
}) => {
  // Compute dynamic styles based on props
  const containerStyle = [
    styles.base,
    sizeStyles[size],
    variant === 'solid' && { backgroundColor: color },
    variant === 'outline' && [styles.outline, { borderColor: color }],
    variant === 'ghost' && { backgroundColor: lightColor },
    disabled && styles.disabled,
  ];

  const textColor =
    variant === 'solid' ? Colors.textOnColor : color;

  return (
    <TouchableOpacity
      style={containerStyle}
      onPress={onPress}
      activeOpacity={disabled ? 1 : 0.72}
      disabled={disabled}
      {...rest}
    >
      <Text style={[styles.label, sizeLabelStyles[size], { color: textColor }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    // Shadow (iOS)
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
    // Shadow (Android)
    elevation: 3,
  },
  outline: {
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
  },
  disabled: {
    opacity: 0.45,
  },
  label: {
    fontWeight: FontWeight.semibold as any,
  },
});

const sizeStyles = StyleSheet.create({
  sm: { paddingVertical: Spacing.xs + 2, paddingHorizontal: Spacing.md },
  md: { paddingVertical: Spacing.sm + 4, paddingHorizontal: Spacing.lg },
  lg: { paddingVertical: Spacing.md, paddingHorizontal: Spacing.xl },
  icon: { width: 72, height: 72, borderRadius: BorderRadius.lg },
});

const sizeLabelStyles = StyleSheet.create({
  sm: { fontSize: FontSize.sm },
  md: { fontSize: FontSize.md },
  lg: { fontSize: FontSize.lg },
  icon: { fontSize: 34, lineHeight: 40, fontWeight: FontWeight.regular as any },
});

export default Button;
