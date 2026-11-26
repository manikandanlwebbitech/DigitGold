/**
 * DigitGold - History Feature Styles
 */

import { StyleSheet } from 'react-native';
import { colors } from '../../../designs/colors';
import { spacing } from '../../../designs/spacing';
import { radii } from '../../../designs/radii';

export const historyStyles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    paddingBottom: spacing.massive,
    gap: spacing.lg,
  },

  // Chart Card
  chartCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.card,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.slate[100],
    alignItems: 'center',
  },
  totalInvestedLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.slate[500],
  },
  totalInvestedAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.slate[900],
    marginTop: 2,
    letterSpacing: -0.5,
  },
  chartContainer: {
    width: '100%',
    height: 160,
    marginTop: spacing.md,
    position: 'relative',
  },
  peakPill: {
    position: 'absolute',
    right: 28,
    top: 36,
    backgroundColor: colors.navy[950],
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radii.full,
  },
  peakPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.common.white,
  },

  // Transaction Items
  transactionCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.card,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.slate[100],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  txIconBox: {
    width: 40,
    height: 40,
    borderRadius: radii.md,
    backgroundColor: colors.gold.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.slate[900],
  },
  txDate: {
    fontSize: 11,
    fontWeight: '400',
    color: colors.slate[400],
    marginTop: 2,
  },
  txGrams: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.status.success,
  },
  txAmount: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.slate[500],
    marginTop: 2,
    textAlign: 'right',
  },
});
