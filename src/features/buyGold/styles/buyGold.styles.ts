/**
 * DigitGold - Buy Gold Feature Styles
 */

import { StyleSheet } from 'react-native';
import { colors } from '../../../designs/colors';
import { spacing } from '../../../designs/spacing';
import { radii } from '../../../designs/radii';

export const buyGoldStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface.card,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: 110,
  },
  heroContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  modeContainer: {
    marginVertical: spacing.md,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate[800],
  },
  conversionBox: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: colors.slate[50],
    borderWidth: 1,
    borderColor: colors.slate[200],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  conversionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.slate[500],
  },
  conversionValue: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.slate[900],
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: spacing.md,
    marginTop: spacing.lg,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.slate[700],
  },
});
