import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { WelcomeScreen } from '../src/features/auth';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

describe('WelcomeScreen (Auth Gate - Screen 2)', () => {
  it('renders all elements matching reference image media_1795418794169_2823947e.jpg', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <WelcomeScreen />
        </SafeAreaProvider>
      );
    });

    const treeStr = JSON.stringify(renderer.toJSON());
    expect(treeStr).toContain('Save Gold');
    expect(treeStr).toContain('Smarter Way');
    expect(treeStr).toContain('Buy digital gold and save');
    expect(treeStr).toContain('through our trusted schemes');
    expect(treeStr).toContain('Login');
    expect(treeStr).toContain('Sign Up');
  });

  it('triggers onLogin when Login button is pressed', () => {
    const onLogin = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <WelcomeScreen onLogin={onLogin} />
        </SafeAreaProvider>
      );
    });

    const loginBtn = renderer.root.findByProps({ testID: 'welcome-login-btn' });
    ReactTestRenderer.act(() => {
      loginBtn.props.onPress();
    });

    expect(onLogin).toHaveBeenCalled();
  });

  it('triggers onSignUp when Sign Up button is pressed', () => {
    const onSignUp = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <WelcomeScreen onSignUp={onSignUp} />
        </SafeAreaProvider>
      );
    });

    const signUpBtn = renderer.root.findByProps({ testID: 'welcome-signup-btn' });
    ReactTestRenderer.act(() => {
      signUpBtn.props.onPress();
    });

    expect(onSignUp).toHaveBeenCalled();
  });
});
