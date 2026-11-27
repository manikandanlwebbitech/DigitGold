/**
 * Unit tests for Gold Savings Schemes Feature MVVM
 */

import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { useSchemesViewModel } from '../src/features/schemes/viewmodels/useSchemesViewModel';
import { GoldSavingsSchemesScreen } from '../src/features/schemes';
import { schemesApi } from '../src/features/schemes/services/schemesApi';

jest.mock('../src/features/schemes/services/schemesApi');
jest.mock('../src/hooks/useGoldRates', () => ({
  useGoldRates: () => ({
    rates: {
      rows: [
        {
          date: '2026-11-27',
          gold24_inr_per_10g: 72400,
          gold22_inr_per_10g: 66400,
          gold18_inr_per_10g: 54300,
          silver999_inr_per_kg: 85000,
          basis: 'recorded',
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

describe('Gold Savings Schemes Feature MVVM', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (schemesApi.getSchemeTypes as jest.Mock).mockResolvedValue({
      success: true,
      message: 'Active scheme types loaded.',
      data: [
        { id: 6, name: 'kavin' },
        { id: 5, name: 'kavingold' },
        { id: 1, name: 'Monthly Gold Ornaments' },
        { id: 3, name: 'Old Gold Advance' },
        { id: 2, name: 'One-Time Lump-Sum' },
        { id: 4, name: 'Wedding Jewellery Advance' },
      ],
    });
  });

  it('loads all 6 active scheme types from model and API', async () => {
    let vm: any;
    const TestComponent = () => {
      vm = useSchemesViewModel();
      return null;
    };

    await ReactTestRenderer.act(async () => {
      ReactTestRenderer.create(<TestComponent />);
    });

    expect(vm.plans.length).toBe(6);
    expect(vm.plans[0].title).toBe('kavin');
    expect(vm.plans[1].title).toBe('kavingold');
    expect(vm.plans[2].title).toBe('Monthly Gold Ornaments');
    expect(vm.plans[3].title).toBe('Old Gold Advance');
    expect(vm.plans[4].title).toBe('One-Time Lump-Sum');
    expect(vm.plans[5].title).toBe('Wedding Jewellery Advance');
  });

  it('renders GoldSavingsSchemesScreen cleanly with API scheme types', async () => {
    let renderer: any;
    await ReactTestRenderer.act(async () => {
      renderer = ReactTestRenderer.create(
        <GoldSavingsSchemesScreen onBack={jest.fn()} onStartScheme={jest.fn()} />
      );
    });

    const textNodes = renderer.root.findAllByType(Text);
    const allText = textNodes
      .map((node: any) =>
        Array.isArray(node.props.children)
          ? node.props.children.join('')
          : String(node.props.children || '')
      )
      .join(' ');

    expect(allText).toContain('Gold Savings Schemes');
    expect(allText).toContain('kavin');
    expect(allText).toContain('kavingold');
    expect(allText).toContain('Monthly Gold Ornaments');
    expect(allText).toContain('Why DigitGold Schemes?');
    expect(allText).toContain('All Plans');
    expect(allText).toContain('Start Gold Scheme Today');
  }, 15000);

  it('updates plans when refreshPlans is triggered', async () => {
    let vm: any;
    const TestComponent = () => {
      vm = useSchemesViewModel();
      return null;
    };

    await ReactTestRenderer.act(async () => {
      ReactTestRenderer.create(<TestComponent />);
    });

    // Change mock to 2 items for refresh
    (schemesApi.getSchemeTypes as jest.Mock).mockResolvedValue({
      success: true,
      message: 'Active scheme types loaded.',
      data: [
        { id: 6, name: 'kavin' },
        { id: 5, name: 'kavingold' },
      ],
    });

    await ReactTestRenderer.act(async () => {
      await vm.refreshPlans();
    });

    expect(vm.plans.length).toBe(2);
    expect(vm.plans[0].title).toBe('kavin');
    expect(vm.plans[1].title).toBe('kavingold');
  });
});
