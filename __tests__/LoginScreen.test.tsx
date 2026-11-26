import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LoginScreen } from '../src/features/auth';

jest.useFakeTimers();

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('LoginScreen (Auth)', () => {
  it('renders correctly matching reference UI elements', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <LoginScreen />
        </SafeAreaProvider>
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('DigitGold');
    expect(treeStr).toContain('Buy your gold');
    expect(treeStr).toContain('Login with your mobile number');
    expect(treeStr).toContain('Send OTP');
    expect(treeStr).toContain('By continuing, you agree to our');
    expect(treeStr).toContain('Terms & Privacy Policy');
  });

  it('triggers onSendOtp with 10-digit phone number', () => {
    const onSendOtp = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <LoginScreen onSendOtp={onSendOtp} />
        </SafeAreaProvider>
      );
    });

    // Find TextInput and enter 10 digits
    const textInput = renderer.root.findByProps({ placeholder: 'Enter Mobile Number' });
    ReactTestRenderer.act(() => {
      textInput.props.onChangeText('9876543210');
    });

    // Find Send OTP Touchable and press
    const sendButton = renderer.root.findByProps({ title: 'Send OTP' });
    ReactTestRenderer.act(() => {
      sendButton.props.onPress();
    });

    // Advance fake timer
    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(700);
    });

    expect(onSendOtp).toHaveBeenCalledWith('9876543210');
  });
});
