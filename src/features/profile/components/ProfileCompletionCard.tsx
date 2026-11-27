/**
 * DigitGold - ProfileCompletionCard
 * 3-Step Milestone Tracker matching user design:
 * [Personal] ─────── [KYC verification] ─────── [Bank Account]
 * Completed steps use the app's deep plum; pending steps use dim slate tones.
 * Flat design: 0 elevation, 0 shadows.
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Svg, {
  Path,
  Rect,
  Circle,
  Line,
} from 'react-native-svg';
import { colors, imperialColors } from '../../../theme/colors';
import {
  moderateScale,
  responsiveFontSize,
} from '../../../utils/responsive';
import type { ProfileCompletionCardProps } from '../../../types/features/profile';

export type { ProfileCompletionCardProps } from '../../../types/features/profile';

// --------------------------------------------------
// 1. PERSONAL PROFILE ICON (ID Card with bust & lines)
// --------------------------------------------------
const PersonalStepIcon: React.FC<{ completed: boolean }> = ({ completed }) => {
  const strokeColor = completed ? colors.common.white : colors.slate[300];
  const strokeW = completed ? 2.5 : 2;

  return (
    <Svg
      width={moderateScale(40)}
      height={moderateScale(30)}
      viewBox="0 0 54 40"
      fill="none"
    >
      {/* Outer Rounded ID Card */}
      <Rect
        x="2"
        y="2"
        width="50"
        height="36"
        rx="6"
        stroke={strokeColor}
        strokeWidth={strokeW}
      />

      {/* Head */}
      <Circle
        cx="16"
        cy="15"
        r="5.5"
        stroke={strokeColor}
        strokeWidth={strokeW}
      />

      {/* Shoulder Arc */}
      <Path
        d="M8 32C8 25.5 11.5 23 16 23C20.5 23 24 25.5 24 32"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />

      {/* Text Info Lines */}
      <Line
        x1="28"
        y1="13"
        x2="44"
        y2="13"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />
      <Line
        x1="28"
        y1="20"
        x2="44"
        y2="20"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />
      <Line
        x1="28"
        y1="27"
        x2="38"
        y2="27"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />
    </Svg>
  );
};

// --------------------------------------------------
// 2. KYC VERIFICATION ICON (Badge with Clip & Checkmark)
// --------------------------------------------------
const KycStepIcon: React.FC<{ completed: boolean }> = ({ completed }) => {
  const strokeColor = completed ? colors.common.white : colors.slate[300];
  const strokeW = completed ? 2.5 : 2;

  return (
    <Svg
      width={moderateScale(42)}
      height={moderateScale(32)}
      viewBox="0 0 58 44"
      fill="none"
    >
      {/* Top Clip */}
      <Path
        d="M24 7V3C24 1.9 24.9 1 26 1H32C33.1 1 34 1.9 34 3V7"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />

      {/* Badge Body */}
      <Rect
        x="2"
        y="7"
        width="46"
        height="34"
        rx="6"
        stroke={strokeColor}
        strokeWidth={strokeW}
      />

      {/* Head */}
      <Circle
        cx="14"
        cy="19"
        r="4.5"
        stroke={strokeColor}
        strokeWidth={strokeW}
      />

      {/* Shoulder Arc */}
      <Path
        d="M7 33C7 28 9.8 26 14 26C18.2 26 21 28 21 33"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />

      {/* Info Lines */}
      <Line
        x1="24"
        y1="18"
        x2="38"
        y2="18"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />
      <Line
        x1="24"
        y1="24"
        x2="34"
        y2="24"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />

      {/* Verification Checkmark Badge at Bottom Right */}
      <Circle
        cx="44"
        cy="31"
        r="9"
        fill={colors.common.white}
        stroke={strokeColor}
        strokeWidth={strokeW}
      />
      <Path
        d="M40 31L43 34L48 28"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

// --------------------------------------------------
// 3. BANK ACCOUNT ICON (Card with Seal & Checkmark)
// --------------------------------------------------
const BankAccountStepIcon: React.FC<{ completed: boolean }> = ({ completed }) => {
  const strokeColor = completed ? colors.common.white : colors.slate[300];
  const strokeW = completed ? 2.5 : 2;

  return (
    <Svg
      width={moderateScale(42)}
      height={moderateScale(32)}
      viewBox="0 0 58 44"
      fill="none"
    >
      {/* Card Body */}
      <Rect
        x="2"
        y="4"
        width="46"
        height="32"
        rx="5"
        stroke={strokeColor}
        strokeWidth={strokeW}
      />

      {/* Top Stripe */}
      <Line
        x1="3"
        y1="12"
        x2="47"
        y2="12"
        stroke={strokeColor}
        strokeWidth={strokeW}
      />

      {/* Card Lines */}
      <Line
        x1="8"
        y1="20"
        x2="20"
        y2="20"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />
      <Line
        x1="8"
        y1="26"
        x2="15"
        y2="26"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
      />

      {/* Scalloped Seal with Checkmark at Bottom Right */}
      <Circle
        cx="44"
        cy="29"
        r="9"
        fill={colors.common.white}
        stroke={strokeColor}
        strokeWidth={strokeW}
      />
      <Path
        d="M40 29L43 32L48 26"
        stroke={strokeColor}
        strokeWidth={strokeW}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

// --------------------------------------------------
// Step circle uses a steady state so incomplete steps stay visibly dim.
// --------------------------------------------------
const StepCircle: React.FC<{
  completed: boolean;
  children: React.ReactNode;
}> = ({ completed, children }) => {
  return (
    <View
      style={[
        styles.stepCircle,
        completed ? styles.stepCircleCompleted : styles.stepCirclePending,
      ]}
    >
      {children}
    </View>
  );
};

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------
export const ProfileCompletionCard: React.FC<ProfileCompletionCardProps> = ({
  personalComplete = false,
  kycComplete = false,
  bankAccountComplete = false,
  onPressStep,
  onPressAction,
}) => {
  const handleStepPress = (step: 'personal' | 'kyc' | 'bank') => {
    if (onPressStep) {
      onPressStep(step);
    } else {
      onPressAction?.();
    }
  };

  const line1Active = personalComplete && kycComplete;
  const line2Active = kycComplete && bankAccountComplete;

  return (
    <View
      style={styles.cardContainer}
      accessibilityLabel="Profile completion steps"
    >
      {/* Connecting Lines Behind Icon Wrappers */}
      <View
        style={[
          styles.connectorLine,
          styles.connectorFirst,
          line1Active ? styles.connectorActive : styles.connectorDim,
        ]}
      />
      <View
        style={[
          styles.connectorLine,
          styles.connectorSecond,
          line2Active ? styles.connectorActive : styles.connectorDim,
        ]}
      />

      {/* 3 Step Columns */}
      <View style={styles.stepsRow}>
        {/* Step 1: Personal */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleStepPress('personal')}
          style={styles.stepColumn}
          accessibilityRole="button"
          accessibilityLabel={`Personal details ${personalComplete ? 'completed' : 'pending'}`}
        >
          <StepCircle completed={personalComplete}>
            <PersonalStepIcon completed={personalComplete} />
          </StepCircle>
          <Text
            style={[
              styles.stepLabel,
              personalComplete ? styles.stepLabelActive : styles.stepLabelDim,
            ]}
          >
            Personal
          </Text>
        </TouchableOpacity>

        {/* Step 2: KYC Verification */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleStepPress('kyc')}
          style={styles.stepColumn}
          accessibilityRole="button"
          accessibilityLabel={`KYC verification ${kycComplete ? 'completed' : 'pending'}`}
        >
          <StepCircle completed={kycComplete}>
            <KycStepIcon completed={kycComplete} />
          </StepCircle>
          <Text
            style={[
              styles.stepLabel,
              kycComplete ? styles.stepLabelActive : styles.stepLabelDim,
            ]}
          >
            KYC verification
          </Text>
        </TouchableOpacity>

        {/* Step 3: Bank Account */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleStepPress('bank')}
          style={styles.stepColumn}
          accessibilityRole="button"
          accessibilityLabel={`Bank account ${bankAccountComplete ? 'completed' : 'pending'}`}
        >
          <StepCircle completed={bankAccountComplete}>
            <BankAccountStepIcon completed={bankAccountComplete} />
          </StepCircle>
          <Text
            style={[
              styles.stepLabel,
              bankAccountComplete ? styles.stepLabelActive : styles.stepLabelDim,
            ]}
          >
            Bank Account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// --------------------------------------------------
// STYLES
// --------------------------------------------------
const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    paddingVertical: moderateScale(16),
    paddingHorizontal: moderateScale(8),
    position: 'relative',
    backgroundColor: colors.common.white,
    borderRadius: moderateScale(16),
    marginBottom: moderateScale(12),
    borderWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  connectorLine: {
    position: 'absolute',
    top: moderateScale(48),
    height: moderateScale(2.5),
    zIndex: 1,
  },
  connectorFirst: {
    left: '18%',
    width: '32%',
  },
  connectorSecond: {
    left: '50%',
    width: '32%',
  },
  connectorActive: {
    backgroundColor: imperialColors.primaryContainer,
  },
  connectorDim: {
    backgroundColor: colors.slate[200],
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    width: '100%',
    zIndex: 2,
  },
  stepCircle: {
    width: moderateScale(60),
    height: moderateScale(60),
    borderRadius: moderateScale(30),
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCirclePending: {
    backgroundColor: colors.slate[50],
    borderWidth: 1,
    borderColor: colors.slate[200],
  },
  stepCircleCompleted: {
    backgroundColor: imperialColors.primaryContainer,
  },
  stepColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  stepLabel: {
    fontSize: responsiveFontSize(13),
    textAlign: 'center',
    marginTop: moderateScale(8),
    lineHeight: moderateScale(18),
  },
  stepLabelActive: {
    color: colors.slate[800],
    fontWeight: '600',
  },
  stepLabelDim: {
    color: colors.slate[400],
    fontWeight: '400',
  },
});
