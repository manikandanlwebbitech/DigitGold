import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OtpVerificationScreen } from '../src/features/auth';

jest.useFakeTimers();

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('OtpVerificationScreen (Responsive UI)', () => {
  it('renders all verification elements cleanly', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <OtpVerificationScreen
            mobileNumber="9876543210"
            onVerifySuccess={jest.fn()}
            onBack={jest.fn()}
          />
        </SafeAreaProvider>
      );
    });

    const jsonStr = JSON.stringify(renderer.toJSON());
    expect(jsonStr).toContain('Verification Code');
    expect(jsonStr).toContain('+91 98765 43210');
    expect(jsonStr).toContain('Verify & Continue');
    expect(jsonStr).toContain("Didn't receive code?");
    expect(jsonStr).toContain('Change Mobile Number');
  });

  it('triggers onVerifySuccess when 4-digit OTP is entered and verified', () => {
    const onVerifySuccess = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <OtpVerificationScreen
            mobileNumber="9876543210"
            onVerifySuccess={onVerifySuccess}
            onBack={jest.fn()}
          />
        </SafeAreaProvider>
      );
    });

    // Enter 4-digit code in hidden input
    const textInput = renderer.root.findByProps({ maxLength: 4 });
    ReactTestRenderer.act(() => {
      textInput.props.onChangeText('1234');
    });

    // Press Verify button
    const verifyButton = renderer.root.findByProps({ title: 'Verify & Continue' });
    ReactTestRenderer.act(() => {
      verifyButton.props.onPress();
    });

    // Fast-forward timer
    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(800);
    });

    expect(onVerifySuccess).toHaveBeenCalled();
  });
});
