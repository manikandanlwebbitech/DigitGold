/**
 * DigitGold - Global Input Components
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput as RNTextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import type { AmountInputProps, FormInputProps, StepperProps } from '../types/components';
import { colors } from '../theme';
import { spacing } from '../designs/spacing';
import { radii } from '../designs/radii';
import { moderateScale, responsiveFontSize } from '../utils/responsive';
import { Icon } from './Icon';

export type { AmountInputProps, FormInputProps, StepperProps };

export const inputStyles = StyleSheet.create({
  // Big Amount Display Input (Buy Gold: ₹ 1,000 or 0.500 g)
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1.5,
    borderBottomColor: colors.slate[200],
    paddingBottom: spacing.xs,
    marginVertical: spacing.sm,
  },
  amountContainerFocused: {
    borderBottomColor: colors.gold[500],
  },
  currencyPrefix: {
    fontSize: responsiveFontSize(30),
    fontWeight: '800',
    color: colors.slate[900],
    marginRight: spacing.xs,
  },
  amountInput: {
    flex: 1,
    fontSize: responsiveFontSize(30),
    fontWeight: '800',
    color: colors.slate[900],
    padding: 0,
    margin: 0,
    minHeight: moderateScale(42),
  },
  unitSuffix: {
    fontSize: responsiveFontSize(20),
    fontWeight: '700',
    color: colors.slate[500],
    marginLeft: spacing.xs,
  },

  // Standard Text Input (Settings / Forms)
  standardContainer: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: responsiveFontSize(13),
    fontWeight: '600',
    color: colors.slate[700],
    marginBottom: spacing.xs,
  },
  textInput: {
    minHeight: moderateScale(48),
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.slate[200],
    backgroundColor: colors.surface.inputBg,
    paddingHorizontal: spacing.md,
    fontSize: responsiveFontSize(14),
    color: colors.slate[900],
  },
  textInputFocused: {
    borderColor: colors.gold[500],
    backgroundColor: colors.common.white,
  },
  helperText: {
    fontSize: responsiveFontSize(11),
    color: colors.slate[500],
    marginTop: spacing.xxs,
  },
  errorText: {
    fontSize: responsiveFontSize(11),
    color: colors.status.error,
    marginTop: spacing.xxs,
  },

  // Stepper Controller (+ and - buttons)
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  stepperButton: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: radii.full,
    borderWidth: 1,
    borderColor: colors.slate[200],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.common.white,
  },
  stepperValue: {
    fontSize: responsiveFontSize(20),
    fontWeight: '800',
    color: colors.slate[900],
    textAlign: 'center',
  },
  stepperUnit: {
    fontSize: responsiveFontSize(12),
    color: colors.slate[500],
    textAlign: 'center',
    marginTop: -2,
  },
});

// 1. Amount Input (Used in Buy Gold & SIP)
export const AmountInput: React.FC<AmountInputProps> = ({
  value,
  onChangeText,
  prefix = '₹',
  suffix,
  placeholder = '0',
  editable = true,
  style,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        inputStyles.amountContainer,
        isFocused && inputStyles.amountContainerFocused,
        style,
      ]}
    >
      {prefix && <Text style={inputStyles.currencyPrefix}>{prefix}</Text>}
      <RNTextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.slate[300]}
        keyboardType="decimal-pad"
        editable={editable}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={inputStyles.amountInput}
      />
      {suffix && <Text style={inputStyles.unitSuffix}>{suffix}</Text>}
    </View>
  );
};

// 2. Standard Form Field Input
export const FormInput: React.FC<FormInputProps> = ({
  label,
  helperText,
  errorText,
  containerStyle,
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[inputStyles.standardContainer, containerStyle]}>
      {label && <Text style={inputStyles.label}>{label}</Text>}
      <RNTextInput
        placeholderTextColor={colors.slate[400]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        style={[inputStyles.textInput, isFocused && inputStyles.textInputFocused]}
        {...rest}
      />
      {errorText ? (
        <Text style={inputStyles.errorText}>{errorText}</Text>
      ) : helperText ? (
        <Text style={inputStyles.helperText}>{helperText}</Text>
      ) : null}
    </View>
  );
};

// 3. Amount Stepper (Used in SIP amount selector)
export const AmountStepper: React.FC<StepperProps> = ({
  value,
  onIncrement,
  onDecrement,
  formatter = (v) => `₹ ${v.toLocaleString('en-IN')}`,
}) => {
  return (
    <View style={inputStyles.stepperContainer}>
      <Text style={inputStyles.stepperValue}>{formatter(value)}</Text>
      <View style={{ flexDirection: 'row', gap: 8, marginLeft: 'auto' }}>
        <TouchableOpacity
          onPress={onDecrement}
          style={inputStyles.stepperButton}
          accessibilityLabel="Decrease"
        >
          <Icon name="minus" size={14} color={colors.slate[800]} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onIncrement}
          style={inputStyles.stepperButton}
          accessibilityLabel="Increase"
        >
          <Icon name="plus" size={14} color={colors.slate[800]} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
