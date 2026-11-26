/**
 * DigitGold - Gold SIP Feature Styles
 */

import { StyleSheet } from 'react-native';
import { colors } from '../../../designs/colors';
import { spacing } from '../../../designs/spacing';
import { radii } from '../../../designs/radii';

export const goldSipStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface.background,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: 110,
    gap: spacing.lg,
  },

  // SIP Hero Banner
  heroCard: {
    backgroundColor: '#0D162A',
    borderRadius: 24,
    padding: spacing.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  heroLeftContent: {
    maxWidth: '65%',
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.common.white,
    letterSpacing: -0.3,
  },
  heroSubtitle: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.slate[300],
    marginTop: 4,
    lineHeight: 18,
  },

  // Benefits List
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.xs,
  },
  benefitIconBox: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    backgroundColor: colors.gold.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.slate[800],
  },
});
