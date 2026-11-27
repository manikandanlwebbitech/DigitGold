/**
 * DigitGold - ProfileScreen Tests matching reference UX/UI
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { ProfileScreen } from '../src/features/profile';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('ProfileScreen', () => {
  it('renders ProfileScreen correctly matching reference UI layout', async () => {
    let renderer: any;
    await ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <ThemeProvider>
            <ProfileScreen onBack={() => {}} />
          </ThemeProvider>
        </SafeAreaProvider>
      );
    });

    const tree = renderer.toJSON();
    expect(tree).toBeDefined();

    const jsonStr = JSON.stringify(tree);

    // Header
    expect(jsonStr).toContain('My Profile');

    // Hero Card
    expect(jsonStr).toContain('MR');
    expect(jsonStr).toContain('Muthu Ramanathan');
    expect(jsonStr).toContain('Gold Club Member');

    // 3-Column Stats Bar
    expect(jsonStr).toContain('ACTIVE PLANS');
    expect(jsonStr).toContain('2 Plans');
    expect(jsonStr).toContain('ACCUMULATED');
    expect(jsonStr).toContain('24.50 g');
    expect(jsonStr).toContain('VAULT');
    expect(jsonStr).toContain('100% Insured');

    // Profile Completion Card with 3-Step Milestone Tracker
    expect(jsonStr).toContain('Personal');
    expect(jsonStr).toContain('KYC verification');
    expect(jsonStr).toContain('Bank Account');

    // Menu List Items
    expect(jsonStr).toContain('Edit Profile');
    expect(jsonStr).toContain('Personal details, contact, delivery address');
    expect(jsonStr).toContain('KYC Verification');
    expect(jsonStr).toContain('ID, PAN card & BIS compliance status');
    expect(jsonStr).toContain('Verified');
    expect(jsonStr).toContain('Notification');
    expect(jsonStr).toContain('Bank Account - Auto Debit');
    expect(jsonStr).toContain('Help & Support');
    expect(jsonStr).toContain('About DigitGold');
    expect(jsonStr).toContain('Security');
    expect(jsonStr).toContain('Logout');
  });
});
