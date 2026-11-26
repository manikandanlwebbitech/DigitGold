/**
 * DigitGold - Family Group Feature Styles
 */

import { StyleSheet } from 'react-native';
import { colors } from '../../../designs/colors';
import { spacing } from '../../../designs/spacing';
import { radii } from '../../../designs/radii';

export const familyGroupStyles = StyleSheet.create({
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
    alignItems: 'center',
  },

  // Family Hero Section
  heroSection: {
    alignItems: 'center',
    marginVertical: spacing.sm,
  },
  groupTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.slate[900],
    marginTop: spacing.md,
    textAlign: 'center',
    letterSpacing: -0.2,
  },
  membersActiveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: radii.full,
    backgroundColor: colors.status.success,
  },

  // Member Item
  memberItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.slate[100],
    width: '100%',
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.slate[800],
  },
  memberGrams: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.slate[900],
  },

  // Donut Chart
  donutContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.lg,
  },
  donutInnerHole: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutTotalText: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.slate[900],
  },
  donutSubText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.slate[400],
    marginTop: 2,
  },

  // Legend Item
  legendItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: radii.full,
    marginRight: 8,
  },
});
