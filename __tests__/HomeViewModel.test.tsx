/**
 * Unit tests for Home Feature MVVM
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { useHomeViewModel } from '../src/features/home/viewmodels/useHomeViewModel';
import { HomeScreen } from '../src/features/home';

jest.mock('../src/hooks/useGoldRates', () => ({
  useGoldRates: () => ({
    rates: null,
    loading: false,
    refreshing: false,
    offline: false,
    error: null,
    refresh: jest.fn(),
  }),
}));

jest.mock('../src/shared/hooks/useGoldRates', () => ({
  useGoldRates: () => ({
    rates: null,
    loading: false,
    refreshing: false,
    offline: false,
    error: null,
    refresh: jest.fn(),
  }),
}));

describe('Home Feature MVVM', () => {
  it('initializes ViewModel with correct defaults', () => {
    let vm: any;
    const TestComponent = () => {
      vm = useHomeViewModel();
      return null;
    };

    ReactTestRenderer.act(() => {
      ReactTestRenderer.create(<TestComponent />);
    });

    expect(vm.userName).toBe('Manikandan');
    expect(vm.greeting).toBe('Good Morning!');
    expect(vm.liveRate.rate).toBe(7485.50);
    expect(vm.portfolio.totalValue).toBe(125000);
    expect(vm.activeScheme.title).toBe('Plan 1 - Gold Ornaments');
    expect(vm.quickActions.length).toBe(3);
  });

  it('renders HomeScreen component cleanly', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(<HomeScreen onNavigate={jest.fn()} />);
    });

    const texts = renderer.root
      .findAllByType('Text')
      .map((t: any) => t.props.children)
      .flat(Infinity)
      .filter(Boolean)
      .join(' ');

    expect(texts).toContain('Hello Manikandan');
    expect(texts).toContain('7,485.50');
    expect(texts).toContain('1,25,000');
    expect(texts).toContain('Buy Gold');
    expect(texts).toContain('Gold SIP');
    expect(texts).toContain('Plan 1 - Gold Ornaments');
  });
});
