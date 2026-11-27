/**
 * DigitGold - EditProfileScreen Unit Tests
 * Verifies clean, single-page 4-field layout (Name, Email, Mobile, Address)
 * without nested cards or tabs.
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { EditProfileScreen } from '../src/features/profile';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('EditProfileScreen', () => {
  it('renders single-page 4-field clean form correctly without tabs', async () => {
    let renderer: any;
    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <EditProfileScreen onBack={() => {}} onSaveSuccess={() => {}} />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    const tree = renderer.toJSON();
    expect(tree).toBeDefined();

    const jsonStr = JSON.stringify(tree);

    // Header & Title
    expect(jsonStr).toContain('Edit Profile');
    expect(jsonStr).toContain('Save');

    // Exactly the 4 required fields in clean single-page format
    expect(jsonStr).toContain('Full Name');
    expect(jsonStr).toContain('Muthu Ramanathan');

    expect(jsonStr).toContain('Email Address');
    expect(jsonStr).toContain('muthu.ramanathan@example.com');

    expect(jsonStr).toContain('Mobile Number');
    expect(jsonStr).toContain('Verified');
    expect(jsonStr).toContain('+91 98765 43210');

    expect(jsonStr).toContain('Address');
    expect(jsonStr).toContain('Coimbatore');

    // Confirm tabs were eliminated
    expect(jsonStr).not.toContain('Personal Details');
    expect(jsonStr).not.toContain('Delivery Address');
    expect(jsonStr).not.toContain('Vault Nominee');

    // Save Action
    expect(jsonStr).toContain('Save Profile Changes');
  });
});
