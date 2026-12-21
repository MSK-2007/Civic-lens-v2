import { StyleSheet } from 'react-native';

export const swissPalette = {
  // Core semantic palette (matched to manishsk.in obsidian dark design system)
  primary: '#2563EB',
  primaryHover: '#3B82F6',
  secondaryBlue: '#3B82F6',
  coral: '#EF4444',
  success: '#10B981',
  successInk: '#6EE7B7',
  warning: '#F59E0B',
  critical: '#EF4444',
  background: '#09090B',
  surface: '#141418',
  textPrimary: '#FAFAFA',
  textSecondary: '#A1A1AA',
  textSubtle: '#71717A',
  border: '#27272A',
  softPurple: 'rgba(37, 99, 235, 0.16)',
  lavenderWash: '#111114',
  softBlue: 'rgba(37, 99, 235, 0.16)',
  softGreen: 'rgba(16, 185, 129, 0.16)',
  softOrange: 'rgba(245, 158, 11, 0.16)',
  softRed: 'rgba(239, 68, 68, 0.16)',

  // Compatibility aliases
  white: '#FFFFFF',
  black: '#09090B',
  muted: '#111114',
  red: '#EF4444',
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
