import { StyleSheet } from 'react-native';

export const swissPalette = {
  // Core semantic palette (matched to Stitch Liquid Glass light design system)
  primary: '#0047FF',
  primaryHover: '#0035C5',
  secondaryBlue: '#0047FF',
  accentYellow: '#EFFF00',
  navy: '#0B1228',
  coral: '#BA1A1A',
  success: '#059669',
  successInk: '#065F46',
  warning: '#D97706',
  critical: '#BA1A1A',
  background: '#F4F6FC',
  surface: '#FFFFFF',
  textPrimary: '#191B25',
  textSecondary: '#434657',
  textSubtle: '#747688',
  border: '#D5D7E6',
  softPurple: '#E8EDFF',
  lavenderWash: '#F2EFFD',
  softBlue: '#E8EDFF',
  softGreen: '#ECFDF5',
  softOrange: '#FEF3C7',
  softRed: '#FFDAD6',

  // Compatibility aliases
  white: '#FFFFFF',
  black: '#191B25',
  muted: '#F2EFFD',
  red: '#BA1A1A',
} as const;

export const swissGeometry = {
  borderStandard: 1,
  borderHeavy: 1.5,
  radiusCard: 20,
  radiusButton: 999,
  radiusInput: 14,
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
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  primaryButtonText: {
    color: swissPalette.white,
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
    paddingHorizontal: 20,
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
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  redButtonText: {
    color: swissPalette.white,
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
    color: swissPalette.white,
  },
});
