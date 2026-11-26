/**
 * DigitGold - Goals Feature Styles
 */

import { StyleSheet } from 'react-native';
import { colors } from '../../../designs/colors';
import { spacing } from '../../../designs/spacing';
import { radii } from '../../../designs/radii';

export const goalsStyles = StyleSheet.create({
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
    paddingBottom: 110,
    gap: spacing.md,
  },

  // Goal Card Item
  goalItemCard: {
    backgroundColor: colors.surface.card,
    borderRadius: radii.card,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.slate[100],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  goalIconContainer: {
    width: 48,
    height: 48,
    borderRadius: radii.lg,
    backgroundColor: colors.gold.pill,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalInfoColumn: {
    flex: 1,
  },
  goalTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate[900],
  },
  goalValues: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.slate[800],
    marginTop: 2,
  },
  goalTargetDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  goalTargetDateText: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.slate[400],
  },

  // Detail Screen Specific
  detailHeroOverlay: {
    backgroundColor: colors.navy[950],
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  detailSheetCard: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    marginTop: -spacing.xl,
    gap: spacing.lg,
  },
  statRowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  statIconBox: {
    width: 44,
    height: 44,
    borderRadius: radii.lg,
    backgroundColor: colors.gold.pill,
    borderWidth: 1,
    borderColor: 'rgba(234, 179, 8, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.slate[500],
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate[900],
    marginTop: 1,
  },
});
