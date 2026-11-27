/**
 * DigitGold - HelpSupportScreen Unit Tests
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { HelpSupportScreen } from '../src/features/profile';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('HelpSupportScreen', () => {
  it('renders contact channels, FAQs, and query form', async () => {
    let renderer: any;
    const mockBack = jest.fn();

    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <HelpSupportScreen onBack={mockBack} />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    const jsonStr = JSON.stringify(renderer.toJSON());

    // Title
    expect(jsonStr).toContain('Help & Support');

    // Contact Cards
    expect(jsonStr).toContain('Call Us');
    expect(jsonStr).toContain('1800-890-GOLD');
    expect(jsonStr).toContain('WhatsApp');
    expect(jsonStr).toContain('Email');

    // FAQs
    expect(jsonStr).toContain('Frequently Asked Questions');
    expect(jsonStr).toContain('Is the digital gold real and physical?');

    // Form
    expect(jsonStr).toContain('Send Us a Message');
    expect(jsonStr).toContain('Submit Query');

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
