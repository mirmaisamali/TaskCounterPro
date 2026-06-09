/**
 * App color palette.
 * All colors in the app should be referenced from here.
 */
const Colors = {
  // Background
  background: '#F8FAFC',
  surface: '#FFFFFF',

  // Brand
  primary: '#4F46E5',       // indigo
  primaryLight: '#EEF2FF',

  // Semantic actions
  increment: '#10B981',     // emerald green
  incrementLight: '#D1FAE5',
  decrement: '#EF4444',     // red
  decrementLight: '#FEE2E2',
  reset: '#6B7280',         // neutral gray
  resetLight: '#F3F4F6',

  // Text
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textOnColor: '#FFFFFF',

  // Border & shadow
  border: '#E5E7EB',
  shadow: '#000000',
} as const;

export default Colors;
