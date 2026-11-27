/**
 * DigitGold - AboutDigitGoldScreen Unit Tests
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { AboutDigitGoldScreen } from '../src/features/profile';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('AboutDigitGoldScreen', () => {
  it('renders company information, BIS hallmark details, and policies', async () => {
    let renderer: any;
    const mockBack = jest.fn();

    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <AboutDigitGoldScreen onBack={mockBack} />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    const jsonStr = JSON.stringify(renderer.toJSON());

    // Title & Brand
    expect(jsonStr).toContain('About DigitGold');
    expect(jsonStr).toContain('DigitGold Reserve');
    expect(jsonStr).toContain('Version 2.4.0');

    // Trust Pillars
    expect(jsonStr).toContain('24K 999.9 BIS Hallmarked');
    expect(jsonStr).toContain('100% Insured Custody');
    expect(jsonStr).toContain('Instant 24/7 Liquidity');

    // Corporate info
    expect(jsonStr).toContain('DigitGold Reserves Pvt. Ltd.');
    expect(jsonStr).toContain('IDBI Trusteeship Services Ltd.');

    // Policies
    expect(jsonStr).toContain('Terms of Service');
    expect(jsonStr).toContain('Privacy Policy');
    expect(jsonStr).toContain('Regulatory & PMLA Compliance');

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
