/**
 * DigitGold - SecurityScreen Unit Tests
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { SecurityScreen } from '../src/features/profile';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('SecurityScreen', () => {
  it('renders 4-Digit Security PIN, Biometrics, Password and Device sessions', async () => {
    let renderer: any;
    const mockBack = jest.fn();

    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <SecurityScreen onBack={mockBack} />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    const jsonStr = JSON.stringify(renderer.toJSON());

    // Title
    expect(jsonStr).toContain('Security & PIN Lock');

    // PIN section
    expect(jsonStr).toContain('4-Digit Security PIN');
    expect(jsonStr).toContain('Change 4-Digit PIN');

    // Biometrics & 2FA
    expect(jsonStr).toContain('Biometric Authentication');
    expect(jsonStr).toContain('Two-Factor Authentication (2FA)');

    // Password Lock
    expect(jsonStr).toContain('Account Password');
    expect(jsonStr).toContain('Change Password');

    // Devices
    expect(jsonStr).toContain('Current Active Device');
    expect(jsonStr).toContain('Log Out From All Devices');

    // Test back button
    const backBtn = renderer.root.findAll(
      (node: any) => node.props?.accessibilityLabel === 'Go back'
    );
    expect(backBtn.length).toBeGreaterThan(0);

    await ReactTestRenderer.act(() => {
      backBtn[0].props.onPress();
    });
    expect(mockBack).toHaveBeenCalledTimes(1);
  });
});
