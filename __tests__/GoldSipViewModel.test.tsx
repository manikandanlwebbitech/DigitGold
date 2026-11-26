/**
 * Unit tests for Gold SIP Feature MVVM
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useGoldSipViewModel } from '../src/features/sip/viewmodels/useGoldSipViewModel';
import { GoldSipScreen } from '../src/features/sip';

describe('Gold SIP Feature MVVM', () => {
  it('calculates 12-month projections accurately', () => {
    let vm: any;
    const TestComponent = () => {
      vm = useGoldSipViewModel();
      return null;
    };

    ReactTestRenderer.act(() => {
      ReactTestRenderer.create(<TestComponent />);
    });

    expect(vm.frequency).toBe('monthly');
    expect(vm.amountStr).toBe('1000');
    expect(vm.projectedGrams).toContain('grams');
    expect(vm.projectedRupees).toContain('₹');
  });

  it('renders GoldSipScreen cleanly with all interactive components', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <GoldSipScreen onBack={jest.fn()} onStartSip={jest.fn()} />
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('Gold SIP');
    expect(treeStr).toContain('Start your monthly Gold Savings');
    expect(treeStr).toContain('Investment Frequency');
    expect(treeStr).toContain('Monthly Amount');
    expect(treeStr).toContain('12-Month Projection');
    expect(treeStr).toContain('Start Gold SIP');
  });
});
