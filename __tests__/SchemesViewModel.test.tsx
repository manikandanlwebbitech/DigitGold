/**
 * Unit tests for Gold Savings Schemes Feature MVVM
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useSchemesViewModel } from '../src/features/schemes/viewmodels/useSchemesViewModel';
import { GoldSavingsSchemesScreen } from '../src/features/schemes';

describe('Gold Savings Schemes Feature MVVM', () => {
  it('loads all 4 savings schemes from model', () => {
    let vm: any;
    const TestComponent = () => {
      vm = useSchemesViewModel();
      return null;
    };

    ReactTestRenderer.act(() => {
      ReactTestRenderer.create(<TestComponent />);
    });

    expect(vm.plans.length).toBe(4);
    expect(vm.plans[0].title).toBe('Plan 1 - Gold Ornaments');
    expect(vm.plans[1].title).toBe('Plan 2 - One-Time Lump Sum');
    expect(vm.plans[2].title).toBe('Plan 3 - Old Gold Advance');
    expect(vm.plans[3].title).toBe('Plan 4 - Wedding Jewellery');
  });

  it('renders GoldSavingsSchemesScreen cleanly', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <GoldSavingsSchemesScreen onBack={jest.fn()} onStartScheme={jest.fn()} />
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('Gold Savings Schemes');
    expect(treeStr).toContain('Plan 1 - Gold Ornaments');
    expect(treeStr).toContain('Plan 2 - One-Time Lump Sum');
    expect(treeStr).toContain('Why DigitGold Schemes?');
    expect(treeStr).toContain('All Plans');
    expect(treeStr).toContain('Start Gold Scheme Today');
  });
});
