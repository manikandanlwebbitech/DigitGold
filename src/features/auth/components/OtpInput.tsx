/**
 * DigitGold - OTP Segmented Code Input Component
 * Fully responsive segmented inputs fitting cleanly on any screen width
 */

import React, { useRef, useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableWithoutFeedback,
  useWindowDimensions,
} from 'react-native';
import { authStyles } from '../styles/auth.styles';
import {
  moderateScale,
  responsiveFontSize,
  device,
} from '../../../utils/responsive';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (code: string) => void;
  disabled?: boolean;
}

export const OtpInput: React.FC<OtpInputProps> = ({
  length = 4,
  value,
  onChange,
  disabled = false,
}) => {
  const inputRef = useRef<any>(null);
  const [isFocused, setIsFocused] = useState(false);
  const { width: windowWidth } = useWindowDimensions();

  // Dynamic responsive box sizing for 4-digit code
  const screenPadding = moderateScale(device.isSmallDevice ? 36 : 48);
  const maxAvailableWidth = Math.min(windowWidth - screenPadding, 340);
  const gap = moderateScale(device.isSmallDevice ? 8 : 12);
  const totalGaps = (length - 1) * gap;
  const boxWidth = Math.min(
    moderateScale(56),
    Math.max(moderateScale(44), Math.floor((maxAvailableWidth - totalGaps) / length))
  );
  const boxHeight = Math.round(boxWidth * 1.16);

  const handleBoxPress = () => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  };

  const codeChars = value.split('');

  return (
    <TouchableWithoutFeedback onPress={handleBoxPress}>
      <View style={authStyles.otpContainer}>
        {/* Hidden actual text input capturing keystrokes */}
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={(text) => {
            const sanitized = text.replace(/[^0-9]/g, '').slice(0, length);
            onChange(sanitized);
          }}
          keyboardType="numeric"
          maxLength={length}
          editable={!disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }}
        />

        {/* Visual segmented boxes */}
        {Array.from({ length }).map((_, index) => {
          const char = codeChars[index] || '';
          const isCurrent = isFocused && index === codeChars.length;
          const isFilled = char.length > 0;

          return (
            <View
              key={index}
              style={[
                authStyles.otpBox,
                {
                  width: boxWidth,
                  height: boxHeight,
                  marginHorizontal: moderateScale(4),
                },
                isFilled && authStyles.otpBoxFilled,
                isCurrent && authStyles.otpBoxFocused,
              ]}
            >
              <Text
                style={[
                  authStyles.otpText,
                  {
                    fontSize: responsiveFontSize(boxWidth > 46 ? 22 : 19),
                  },
                ]}
              >
                {char}
              </Text>
            </View>
          );
        })}
      </View>
    </TouchableWithoutFeedback>
  );
};
