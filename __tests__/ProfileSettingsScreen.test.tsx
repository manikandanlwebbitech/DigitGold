/**
 * DigitGold - ProfileSettingsScreen & Theme Switching Tests
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { ProfileSettingsScreen } from '../src/features/profile/screens/ProfileSettingsScreen';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

test('renders ProfileSettingsScreen correctly with Priya Sharma and Gold Holding', async () => {
  let renderer: any;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <SafeAreaProvider initialMetrics={initialMetrics}>
        <ThemeProvider>
          <ProfileSettingsScreen onBack={() => {}} />
        </ThemeProvider>
      </SafeAreaProvider>
    );
  });

  const tree = renderer.toJSON();
  expect(tree).toBeDefined();

  // Test that string contents exist in the render tree
  const jsonStr = JSON.stringify(tree);
  expect(jsonStr).toContain('Profile');
  expect(jsonStr).toContain('Priya Sharma');
  expect(jsonStr).toContain('+91 98765 43210');
  expect(jsonStr).toContain('GOLD HOLDING');
  expect(jsonStr).toContain('2.450 g');
  expect(jsonStr).toContain('Gold');
  expect(jsonStr).toContain('Tier');
  expect(jsonStr).toContain('My Account');
  expect(jsonStr).toContain('KYC Verification');
  expect(jsonStr).toContain('Completed');
  expect(jsonStr).toContain('App Appearance');
  expect(jsonStr).toContain('Light');
  expect(jsonStr).toContain('Log Out');
});
