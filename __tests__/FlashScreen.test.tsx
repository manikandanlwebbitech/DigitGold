import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FlashScreen } from '../src/features/flash';

jest.useFakeTimers();

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('FlashScreen', () => {
  it('renders correctly with image asset and brand tagline', () => {
    let renderer: ReactTestRenderer.ReactTestRenderer;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <FlashScreen duration={1000} />
        </SafeAreaProvider>
      );
    });
    expect(renderer!.toJSON()).toBeTruthy();
    const jsonStr = JSON.stringify(renderer!.toJSON());
    expect(jsonStr).toContain('DigitGold');
    expect(jsonStr).toContain('24K Digital Gold');
  });

  it('triggers onFinish when duration expires', () => {
    const onFinish = jest.fn();
    ReactTestRenderer.act(() => {
      ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <FlashScreen duration={1000} onFinish={onFinish} />
        </SafeAreaProvider>
      );
    });

    ReactTestRenderer.act(() => {
      jest.advanceTimersByTime(2500);
    });

    expect(onFinish).toHaveBeenCalled();
  });
});
