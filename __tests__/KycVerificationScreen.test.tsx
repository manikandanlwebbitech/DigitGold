/**
 * DigitGold - KycVerificationScreen Unit Tests
 * Verifies 2-step tab flow (PAN Card -> Selfie / Face Verification)
 * and confirms Aadhaar is removed as requested.
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { KycVerificationScreen } from '../src/features/profile';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('KycVerificationScreen', () => {
  it('renders 2 tabs (PAN Card and Selfie) and confirms Aadhaar is removed', async () => {
    let renderer: any;
    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <KycVerificationScreen
              onBack={() => {}}
              onVerificationComplete={() => {}}
            />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    const tree = renderer.toJSON();
    expect(tree).toBeDefined();

    const jsonStr = JSON.stringify(tree);

    // Header & Security
    expect(jsonStr).toContain('KYC Verification');
    expect(jsonStr).toContain('256-Bit SSL');

    // 2 Tabs present
    expect(jsonStr).toContain('PAN Card');
    expect(jsonStr).toContain('Selfie / Face Check');

    // Tab 1: PAN elements
    expect(jsonStr).toContain('Permanent Account Number (PAN)');
    expect(jsonStr).toContain('PAN Card Number');
    expect(jsonStr).toContain('ABCDE1234F');
    expect(jsonStr).toContain('MUTHU RAMANATHAN');
    expect(jsonStr).toContain('Full Name (as printed on PAN)');
    expect(jsonStr).toContain('Continue to Face Verification →');

    // Aadhaar must NOT be present
    expect(jsonStr).not.toContain('Aadhaar');
    expect(jsonStr).not.toContain('12-Digit Aadhaar');

    // Compliance & Security Card
    expect(jsonStr).toContain('Prevention of Money Laundering Act (PMLA)');
  });

  it('allows switching to Selfie / Face Check tab', async () => {
    let renderer: any;
    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <KycVerificationScreen
              onBack={() => {}}
              onVerificationComplete={() => {}}
            />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    // Find the Selfie / Face Check tab button or the Continue button
    const continueBtn = renderer.root.findAll(
      (node: any) =>
        node.props?.accessibilityLabel === 'Proceed to Selfie Verification' ||
        node.props?.children === 'Continue to Face Verification →'
    );
    expect(continueBtn.length).toBeGreaterThan(0);

    // Simulate clicking Continue to Face Verification
    await ReactTestRenderer.act(() => {
      continueBtn[0].props.onPress();
    });

    const updatedJson = JSON.stringify(renderer.toJSON());
    expect(updatedJson).toContain('Selfie / Face Verification');
    expect(updatedJson).toContain('Retake Selfie');
    expect(updatedJson).toContain('Submit KYC for Instant Verification');
  });
});
