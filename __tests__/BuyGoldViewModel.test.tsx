/**
 * Unit tests for Buy Gold Feature MVVM
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useBuyGoldViewModel } from '../src/features/buyGold/viewmodels/useBuyGoldViewModel';
import { BuyGoldScreen } from '../src/features/buyGold';

jest.mock('../src/hooks/useGoldRates', () => ({
  useGoldRates: () => ({
    rates: {
      rows: [
        {
          goldRate24k: 7850,
          goldRate22k: 7200,
          change: 12,
          isPositive: true,
          timestamp: '2026-11-20T10:00:00Z',
        },
      ],
    },
    loading: false,
    refreshing: false,
    offline: false,
    error: null,
    refresh: jest.fn(),
  }),
}));

jest.mock('../src/shared/hooks/useGoldRates', () => ({
  useGoldRates: () => ({
    rates: {
      rows: [
        {
          goldRate24k: 7850,
          goldRate22k: 7200,
          change: 12,
          isPositive: true,
          timestamp: '2026-11-20T10:00:00Z',
        },
      ],
    },
    loading: false,
    refreshing: false,
    offline: false,
    error: null,
    refresh: jest.fn(),
  }),
}));

describe('Buy Gold Feature MVVM', () => {
  it('initializes with default ₹1,000 preset and calculates grams correctly', () => {
    let vm: any;
    const TestComponent = () => {
      vm = useBuyGoldViewModel();
      return null;
    };

    ReactTestRenderer.act(() => {
      ReactTestRenderer.create(<TestComponent />);
    });

    expect(vm.mode).toBe('quick');
    expect(vm.amountStr).toBe('1000');
    expect(vm.selectedPresetId).toBe('1000');
    expect(vm.finalPayableRupees).toBe(1000);
    expect(parseFloat(vm.calculatedGrams)).toBeGreaterThan(0.1);
  });

  it('switches presets and recalculates grams correctly', () => {
    let vm: any;
    const TestComponent = () => {
      vm = useBuyGoldViewModel();
      return null;
    };

    ReactTestRenderer.act(() => {
      ReactTestRenderer.create(<TestComponent />);
    });

    ReactTestRenderer.act(() => {
      vm.selectPreset(vm.presets[0]); // ₹100
    });

    expect(vm.amountStr).toBe('100');
    expect(vm.finalPayableRupees).toBe(100);
    expect(parseFloat(vm.calculatedGrams)).toBeCloseTo(0.013, 2);
  });

  it('renders BuyGoldScreen cleanly', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <BuyGoldScreen onBack={jest.fn()} onProceedToPay={jest.fn()} />
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('Buy Gold');
    expect(treeStr).toContain('Quick Buy');
    expect(treeStr).toContain('Custom Grams');
    expect(treeStr).toContain('Popular Presets');
    expect(treeStr).toContain('Augmont Secured Vault');
    expect(treeStr).toContain('Proceed to Pay');
  });
});
