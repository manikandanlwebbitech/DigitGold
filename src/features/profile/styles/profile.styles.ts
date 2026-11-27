/**
 * DigitGold - Profile Screen Styles (Pixel-accurate to Reference Image)
 */

import { StyleSheet } from 'react-native';
import { colors } from '../../../designs/colors';
import { spacing } from '../../../designs/spacing';
import { radii } from '../../../designs/radii';
import { moderateScale, responsiveFontSize } from '../../../utils/responsive';

export const profileStyles = StyleSheet.create({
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
  header: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: moderateScale(14),
  },
  headerTitle: {
    fontSize: responsiveFontSize(18),
    fontWeight: '700',
    color: '#0F172A',
    letterSpacing: -0.2,
  },
  scrollContent: {
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScale(4),
  },
  userSection: {
    alignItems: 'center',
    marginTop: moderateScale(4),
    marginBottom: moderateScale(16),
  },
  avatarRing: {
    width: moderateScale(88),
    height: moderateScale(88),
    borderRadius: 9999,
    padding: moderateScale(3),
    borderWidth: 2.5,
    borderColor: '#F5C042',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    width: '100%',
    height: '100%',
    borderRadius: 9999,
    overflow: 'hidden',
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  avatarInitials: {
    fontSize: responsiveFontSize(24),
    fontWeight: '700',
    color: '#B45309',
  },
  userName: {
    fontSize: responsiveFontSize(20),
    fontWeight: '700',
    color: '#0F172A',
    marginTop: moderateScale(10),
    letterSpacing: -0.3,
  },
  userPhone: {
    fontSize: responsiveFontSize(13),
    fontWeight: '400',
    color: '#64748B',
    marginTop: moderateScale(3),
  },
  userEmail: {
    fontSize: responsiveFontSize(13),
    fontWeight: '400',
    color: '#64748B',
    marginTop: moderateScale(2),
  },

  // Gold Holding Card (Exact Reference Matching)
  goldHoldingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFDF7',
    borderRadius: moderateScale(16),
    borderWidth: 1.2,
    borderColor: '#FDE7BE',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(14),
    marginBottom: moderateScale(16),
  },
  goldHoldingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    flex: 1,
  },
  goldHoldingIconBox: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(10),
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldHoldingLabel: {
    fontSize: responsiveFontSize(10),
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  goldHoldingValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: moderateScale(2),
  },
  goldHoldingGrams: {
    fontSize: responsiveFontSize(15),
    fontWeight: '800',
    color: '#0F172A',
  },
  goldHoldingInr: {
    fontSize: responsiveFontSize(13),
    fontWeight: '500',
    color: '#64748B',
  },
  goldTierBadge: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: moderateScale(18),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(4),
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: moderateScale(68),
  },
  goldTierText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: '#92400E',
    textAlign: 'center',
    lineHeight: responsiveFontSize(13),
  },

  // Main Grouped Settings Card
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(22),
    borderWidth: 1,
    borderColor: '#F1F5F9',
    overflow: 'hidden',
    marginBottom: moderateScale(18),
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: moderateScale(14),
    paddingHorizontal: moderateScale(16),
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  settingRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    flex: 1,
  },
  settingIconCircle: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTitle: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '600',
    color: '#1E293B',
    letterSpacing: -0.1,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(8),
  },
  completedBadge: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#86EFAC',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(3),
  },
  completedBadgeText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '700',
    color: '#16A34A',
  },
  appearanceBadge: {
    backgroundColor: '#F1F5F9',
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(3),
  },
  appearanceBadgeText: {
    fontSize: responsiveFontSize(11),
    fontWeight: '600',
    color: '#64748B',
  },

  // Log Out Button
  logoutButton: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FEE2E2',
    borderRadius: moderateScale(24),
    paddingVertical: moderateScale(13),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(8),
    minHeight: moderateScale(48),
  },
  logoutText: {
    fontSize: responsiveFontSize(15),
    fontWeight: '700',
    color: '#EF4444',
  },

  // Appearance & Theme Modal Styles
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: moderateScale(28),
    borderTopRightRadius: moderateScale(28),
    paddingHorizontal: moderateScale(24),
    paddingTop: moderateScale(20),
    paddingBottom: moderateScale(36),
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScale(18),
  },
  modalTitle: {
    fontSize: responsiveFontSize(18),
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  modalSubtitle: {
    fontSize: responsiveFontSize(12.5),
    color: '#64748B',
    marginTop: moderateScale(2),
  },
  modalCloseBtn: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  darkModeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: moderateScale(16),
    padding: moderateScale(16),
    borderWidth: 1,
    marginBottom: moderateScale(20),
  },
  darkModeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    flex: 1,
  },
  darkModeIconBox: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  darkModeTitle: {
    fontSize: responsiveFontSize(15),
    fontWeight: '700',
  },
  darkModeDesc: {
    fontSize: responsiveFontSize(12),
    marginTop: moderateScale(2),
  },
  themeSectionHeader: {
    fontSize: responsiveFontSize(11.5),
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: moderateScale(12),
  },
  themeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: moderateScale(16),
    borderWidth: 1.5,
    padding: moderateScale(14),
    marginBottom: moderateScale(10),
  },
  themeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(12),
    flex: 1,
  },
  themeSwatch: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  themeName: {
    fontSize: responsiveFontSize(14.5),
    fontWeight: '700',
  },
  themeTagline: {
    fontSize: responsiveFontSize(12),
    marginTop: moderateScale(2),
  },
  themeCheckCircle: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
