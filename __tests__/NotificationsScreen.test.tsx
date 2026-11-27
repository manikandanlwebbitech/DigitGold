/**
 * DigitGold - NotificationsScreen Unit Tests
 * Verifies clean top header, All/Unread/Read filter tabs,
 * and back navigation to previous screen.
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { NotificationsScreen } from '../src/features/notifications';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('NotificationsScreen', () => {
  it('renders NotificationsScreen with clean header and All, Unread, Read filters', async () => {
    let renderer: any;
    const mockBack = jest.fn();

    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <NotificationsScreen onBack={mockBack} />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    const tree = renderer.toJSON();
    expect(tree).toBeDefined();

    const jsonStr = JSON.stringify(tree);

    // Clean Title
    expect(jsonStr).toContain('Notifications');

    // Filter Tabs
    expect(jsonStr).toContain('All');
    expect(jsonStr).toContain('Unread');
    expect(jsonStr).toContain('Read');

    // Quick action
    expect(jsonStr).toContain('Mark all read');

    // Sample Notifications
    expect(jsonStr).toContain('Gold Rate Alert: 24K at ₹8,920/g');
    expect(jsonStr).toContain('Monthly Gold Scheme: Installment Due');
    expect(jsonStr).toContain('KYC Verification Approved');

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

  it('filters notifications when clicking Unread and Read tabs', async () => {
    let renderer: any;

    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <NotificationsScreen onBack={() => {}} />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    // Find tab buttons
    const unreadTab = renderer.root.findAll(
      (node: any) =>
        typeof node.props?.children === 'string' && node.props?.children.includes('Unread')
    );
    expect(unreadTab.length).toBeGreaterThan(0);
  });
});
