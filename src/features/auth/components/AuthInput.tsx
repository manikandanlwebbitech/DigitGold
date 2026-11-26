/**
 * DigitGold - Auth Mobile Input Component
 * Clean, responsive input with phone icon matching reference UI & dark mode
 */

import React, { useState } from 'react';
import { View, TextInput } from 'react-native';
import { useTheme } from '../../../theme/ThemeContext';
import { Icon } from '../../../components/Icon';
import {
  authStyles,
  AUTH_PLACEHOLDER_COLOR,
  AUTH_PRIMARY_COLOR,
} from '../styles/auth.styles';
import { moderateScale } from '../../../utils/responsive';
import type { AuthInputProps } from '../../../types/features/auth';

export const AuthInput: React.FC<AuthInputProps> = ({
  value,
  onChangeText,
  placeholder = 'Enter Mobile Number',
  keyboardType = 'phone-pad',
  maxLength = 10,
  autoFocus = false,
  disabled = false,
  onFocus,
  onBlur,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const { theme, isDark } = useTheme();

  return (
    <View
      style={[
        authStyles.inputWrapper,
        {
          backgroundColor: isDark
            ? theme.colors.navy[900]
            : authStyles.inputWrapper.backgroundColor,
          borderColor: isFocused
            ? isDark
              ? theme.colors.gold[400]
              : AUTH_PRIMARY_COLOR
            : isDark
            ? theme.colors.common.borderLight
            : authStyles.inputWrapper.borderColor,
        },
      ]}
    >
      <View style={authStyles.inputIcon}>
        <Icon
          name="phone"
          size={moderateScale(18)}
          color={
            isFocused
              ? isDark
                ? theme.colors.gold[400]
                : AUTH_PRIMARY_COLOR
              : isDark
              ? theme.colors.text.muted
              : '#3F2C4B'
          }
        />
      </View>
      <TextInput
        style={[
          authStyles.textInput,
          { color: isDark ? theme.colors.text.primary : '#1B0924' },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={
          isDark ? theme.colors.slate[400] : AUTH_PLACEHOLDER_COLOR
        }
        keyboardType={keyboardType}
        maxLength={maxLength}
        autoFocus={autoFocus}
        editable={!disabled}
        onFocus={() => {
          setIsFocused(true);
          onFocus?.();
        }}
        onBlur={() => {
          setIsFocused(false);
          onBlur?.();
        }}
        autoCorrect={false}
      />
    </View>
  );
};
