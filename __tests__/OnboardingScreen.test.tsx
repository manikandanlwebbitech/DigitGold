import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OnboardingScreen } from '../src/features/onbonding';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('OnboardingScreen', () => {
  it('renders all slides and navigation elements', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <OnboardingScreen onGetStarted={jest.fn()} />
        </SafeAreaProvider>
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('Skip');
    expect(treeStr).toContain('Save Gold');
    expect(treeStr).toContain('Smarter');
    expect(treeStr).toContain('Way');
    expect(treeStr).toContain('Buy digital gold and save');
    expect(treeStr).toContain('through our trusted schemes');
    expect(treeStr).toContain('Login');
    expect(treeStr).toContain('Sign Up');
  });

  it('triggers onSkip when skip button is pressed', () => {
    const onSkip = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <OnboardingScreen onGetStarted={jest.fn()} onSkip={onSkip} />
        </SafeAreaProvider>
      );
    });

    const skipButton = renderer.root.findByProps({ testID: 'onboarding-skip-btn' });
    ReactTestRenderer.act(() => {
      skipButton.props.onPress();
    });

    expect(onSkip).toHaveBeenCalled();
  });

  it('triggers onLogin when Login button is pressed', () => {
    const onLogin = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <OnboardingScreen onLogin={onLogin} />
        </SafeAreaProvider>
      );
    });

    const loginButton = renderer.root.findByProps({ testID: 'onboarding-login-btn' });
    ReactTestRenderer.act(() => {
      loginButton.props.onPress();
    });

    expect(onLogin).toHaveBeenCalled();
  });

  it('triggers onSignUp when Sign Up button is pressed', () => {
    const onSignUp = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <OnboardingScreen onSignUp={onSignUp} />
        </SafeAreaProvider>
      );
    });

    const signUpButton = renderer.root.findByProps({ testID: 'onboarding-signup-btn' });
    ReactTestRenderer.act(() => {
      signUpButton.props.onPress();
    });

    expect(onSignUp).toHaveBeenCalled();
  });
});
