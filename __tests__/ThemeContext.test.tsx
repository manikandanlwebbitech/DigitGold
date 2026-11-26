import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Text, TouchableOpacity, View } from 'react-native';
import { ThemeProvider, useTheme } from '../src/theme/ThemeContext';
import { COLOR_THEME_OPTIONS, ColorThemeName } from '../src/designs/colors';

const ThemeConsumer = () => {
  const { theme, isDark, mode, colorTheme, setColorTheme, toggleTheme } = useTheme();

  return (
    <View>
      <Text testID="theme-mode">{mode}</Text>
      <Text testID="theme-isDark">{isDark ? 'true' : 'false'}</Text>
      <Text testID="theme-color">{colorTheme}</Text>
      <Text testID="theme-primary-bg">{theme.colors.surface.background}</Text>

      <TouchableOpacity testID="toggle-dark-btn" onPress={toggleTheme}>
        <Text>Toggle Dark</Text>
      </TouchableOpacity>

      {COLOR_THEME_OPTIONS.map((option) => (
        <TouchableOpacity
          key={option.id}
          testID={`set-${option.id}-btn`}
          onPress={() => setColorTheme(option.id)}
        >
          <Text>{option.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

describe('ThemeContext Dynamic Color & Dark Mode Switching', () => {
  it('switches between all 5 color themes (Royal Green, Purple, Red, Black, Classic)', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <ThemeProvider>
          <ThemeConsumer />
        </ThemeProvider>
      );
    });

    const colorText = renderer.root.findByProps({ testID: 'theme-color' });
    expect(colorText.props.children).toBe('classic');

    // Switch to Royal Green
    const greenBtn = renderer.root.findByProps({ testID: 'set-royalGreen-btn' });
    ReactTestRenderer.act(() => {
      greenBtn.props.onPress();
    });
    expect(renderer.root.findByProps({ testID: 'theme-color' }).props.children).toBe('royalGreen');

    // Switch to Purple
    const purpleBtn = renderer.root.findByProps({ testID: 'set-purple-btn' });
    ReactTestRenderer.act(() => {
      purpleBtn.props.onPress();
    });
    expect(renderer.root.findByProps({ testID: 'theme-color' }).props.children).toBe('purple');

    // Switch to Red
    const redBtn = renderer.root.findByProps({ testID: 'set-red-btn' });
    ReactTestRenderer.act(() => {
      redBtn.props.onPress();
    });
    expect(renderer.root.findByProps({ testID: 'theme-color' }).props.children).toBe('red');

    // Switch to Black
    const blackBtn = renderer.root.findByProps({ testID: 'set-black-btn' });
    ReactTestRenderer.act(() => {
      blackBtn.props.onPress();
    });
    expect(renderer.root.findByProps({ testID: 'theme-color' }).props.children).toBe('black');
  });

  it('toggles Dark Mode across themes', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <ThemeProvider>
          <ThemeConsumer />
        </ThemeProvider>
      );
    });

    const isDarkText = renderer.root.findByProps({ testID: 'theme-isDark' });
    expect(isDarkText.props.children).toBe('false');

    const toggleBtn = renderer.root.findByProps({ testID: 'toggle-dark-btn' });
    ReactTestRenderer.act(() => {
      toggleBtn.props.onPress();
    });

    expect(renderer.root.findByProps({ testID: 'theme-isDark' }).props.children).toBe('true');
    expect(renderer.root.findByProps({ testID: 'theme-mode' }).props.children).toBe('dark');
  });
});
