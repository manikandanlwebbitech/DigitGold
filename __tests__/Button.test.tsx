import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { Button } from '../src/components/Button';
import {
  BUTTON_PURPLE_BG,
  BUTTON_GOLD_TEXT,
  BUTTON_GOLD_ICON,
} from '../src/components/Button';

describe('Global Reusable Button Component', () => {
  it('renders default button with lightly purple background and clean gold text', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <Button title="Proceed to Pay" onPress={jest.fn()} />
      );
    });

    const tree = renderer.toJSON();
    expect(tree).toBeDefined();

    // Verify root TouchableOpacity has lightly purple background
    const rootStyle = Array.isArray(tree.props.style)
      ? Object.assign({}, ...tree.props.style)
      : tree.props.style;
    expect(rootStyle.backgroundColor).toBe(BUTTON_PURPLE_BG);

    // Verify Text has clean gold color
    const textNode = renderer.root.findByType('Text');
    const textStyle = Array.isArray(textNode.props.style)
      ? Object.assign({}, ...textNode.props.style)
      : textNode.props.style;
    expect(textStyle.color).toBe(BUTTON_GOLD_TEXT);
  });

  it('renders icon with clean gold color when iconRight is provided', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <Button
          title="Next"
          iconRight="arrowRight"
          onPress={jest.fn()}
        />
      );
    });

    const jsonStr = JSON.stringify(renderer.toJSON());
    expect(jsonStr).toContain(BUTTON_GOLD_ICON);
  });

  it('triggers onPress callback when clicked', () => {
    const onPress = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <Button testID="custom-btn" title="Click Me" onPress={onPress} />
      );
    });

    const btn = renderer.root.findByProps({ testID: 'custom-btn' });
    ReactTestRenderer.act(() => {
      btn.props.onPress();
    });

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('disables interaction when loading or disabled is true', () => {
    const onPress = jest.fn();
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <Button
          testID="disabled-btn"
          title="Loading..."
          loading={true}
          onPress={onPress}
        />
      );
    });

    // When loading, ActivityIndicator is displayed
    const activityIndicator = renderer.root.findByType('ActivityIndicator');
    expect(activityIndicator).toBeDefined();

    const tree = renderer.toJSON();
    expect(tree.props.accessibilityState?.disabled).toBe(true);
  });
});
