/**
 * DigitGold - Festival Feature Styles
 */

import { StyleSheet } from 'react-native';
import { colors } from '../../../designs/colors';
import { spacing } from '../../../designs/spacing';
import { radii } from '../../../designs/radii';

export const festivalStyles = StyleSheet.create({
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
  heroBanner: {
    backgroundColor: '#2A0B00',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
    alignItems: 'center',
    position: 'relative',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.common.white,
    textAlign: 'center',
    marginTop: spacing.md,
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.gold[200],
    textAlign: 'center',
    marginTop: 4,
  },
  sheetContainer: {
    flex: 1,
    backgroundColor: colors.surface.card,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    gap: spacing.lg,
  },
  bonusBadgeBox: {
    backgroundColor: '#FFF7E8',
    borderWidth: 1,
    borderColor: '#FDE7BE',
    borderRadius: radii.xl,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  bonusTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.gold[800],
  },
  bonusSubtitle: {
    fontSize: 11,
    color: colors.slate[600],
    marginTop: 2,
  },
});
