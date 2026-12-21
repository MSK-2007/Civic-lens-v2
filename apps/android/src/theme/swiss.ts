import { StyleSheet } from 'react-native';

export const swissPalette = {
  // Core semantic palette (aligned with CivicLens unified design system)
  primary: '#5B45F5',
  primaryHover: '#4C36E0',
  secondaryBlue: '#3957E8',
  coral: '#FF6B6B',
  success: '#12B886',
  successInk: '#087453',
  warning: '#F5A623',
  critical: '#E5484D',
  background: '#F8F9FC',
  surface: '#FFFFFF',
  textPrimary: '#14172B',
  textSecondary: '#5B6178',
  textSubtle: '#7C8299',
  border: '#E4E6F0',
  softPurple: '#EEEBFF',
  lavenderWash: '#F2EFFD',
  softBlue: '#EAF0FF',
  softGreen: '#ECFDF5',
  softOrange: '#FFF3DF',
  softRed: '#FEECEC',

  // Compatibility aliases
  white: '#FFFFFF',
  black: '#14172B',
  muted: '#F8F9FC',
  red: '#E5484D',
} as const;

export const swissGeometry = {
  borderStandard: 1,
  borderHeavy: 1.5,
  radiusCard: 16,
  radiusButton: 12,
  radiusInput: 12,
  radiusPill: 999,
  touchMin: 44,
} as const;

export const swissStyles = StyleSheet.create({
  field: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: swissPalette.textPrimary,
  },
  input: {
    minHeight: swissGeometry.touchMin,
    borderWidth: swissGeometry.borderStandard,
    borderColor: swissPalette.border,
    borderRadius: swissGeometry.radiusInput,
    backgroundColor: swissPalette.surface,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: swissPalette.textPrimary,
  },
  primaryButton: {
    minHeight: swissGeometry.touchMin,
    borderRadius: swissGeometry.radiusButton,
    backgroundColor: swissPalette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  primaryButtonText: {
    color: swissPalette.surface,
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryButton: {
    minHeight: swissGeometry.touchMin,
    borderWidth: swissGeometry.borderStandard,
    borderColor: swissPalette.border,
    borderRadius: swissGeometry.radiusButton,
    backgroundColor: swissPalette.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  secondaryButtonText: {
    color: swissPalette.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
  redButton: {
    minHeight: swissGeometry.touchMin,
    borderRadius: swissGeometry.radiusButton,
    backgroundColor: swissPalette.critical,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  redButtonText: {
    color: swissPalette.surface,
    fontSize: 14,
    fontWeight: '700',
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  link: {
    color: swissPalette.primary,
    fontWeight: '600',
    fontSize: 13,
    textAlign: 'center',
  },
  linkSmall: {
    color: swissPalette.primary,
    fontWeight: '600',
    fontSize: 12,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minHeight: 38,
    justifyContent: 'center',
    borderWidth: swissGeometry.borderStandard,
    borderColor: swissPalette.border,
    borderRadius: swissGeometry.radiusPill,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: swissPalette.surface,
  },
  chipActive: {
    backgroundColor: swissPalette.primary,
    borderColor: swissPalette.primary,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: swissPalette.textPrimary,
  },
  chipTextActive: {
    color: swissPalette.surface,
  },
});
