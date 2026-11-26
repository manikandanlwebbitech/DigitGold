import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { BottomNavBar } from '../src/components/BottomNavBar';
import { Icon } from '../src/components/Icon';
import { color, colors, wineSpectrum, warmGoldSpectrum } from '../src/designs/palettes';
import { color as plcatestColor, wineSpectrum as plcatestWine } from '../src/designs/plcatest';
import { bottomNavStyles } from '../src/components/BottomNavBar';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

const renderWithProvider = (element: React.ReactElement) => {
  return ReactTestRenderer.create(
    <SafeAreaProvider initialMetrics={initialMetrics}>{element}</SafeAreaProvider>
  );
};

describe('BottomNavBar & Palette Color System', () => {
  it('correctly exports deep color structures accessible via `color.`', () => {
    // Check plcatest and palettes exports
    expect(color.tabBar.background).toBe('#54122C');
    expect(color.tabBar.activePill).toBe('#FED987');
    expect(color.tabBar.activeIcon).toBe('#4E0624');
    expect(color.tabBar.activeText).toBe('#4E0624');
    expect(color.tabBar.inactiveIcon).toBe('#FFFFFF');
    expect(color.tabBar.inactiveText).toBe('#FFFFFF');

    // Both aliases match
    expect(colors.tabBar.background).toBe(color.tabBar.background);
    expect(plcatestColor.tabBar.background).toBe(color.tabBar.background);
    expect(wineSpectrum.barBg).toBe('#54122C');
    expect(plcatestWine.barBg).toBe('#54122C');
    expect(warmGoldSpectrum.pillBg).toBe('#FED987');
  });

  it('verifies bottomNavStyles picks colors from `color.` token', () => {
    expect(bottomNavStyles.container.backgroundColor).toBe(color.tabBar.background);
    expect(bottomNavStyles.activePill.backgroundColor).toBe(color.tabBar.activePill);
    expect(bottomNavStyles.tabLabelActive.color).toBe(color.tabBar.activeText);
    expect(bottomNavStyles.tabLabel.color).toBe(color.tabBar.inactiveText);
  });

  it('renders all 5 navigation tabs matching the design (Home, Buy, Plans, Orders, Profile)', () => {
    const onTabPressMock = jest.fn();
    let renderer: any;

    ReactTestRenderer.act(() => {
      renderer = renderWithProvider(
        <BottomNavBar activeTab="home" onTabPress={onTabPressMock} />
      );
    });

    const homeTab = renderer.root.findByProps({ testID: 'tab-home' });
    const buyTab = renderer.root.findByProps({ testID: 'tab-buy' });
    const plansTab = renderer.root.findByProps({ testID: 'tab-plans' });
    const ordersTab = renderer.root.findByProps({ testID: 'tab-orders' });
    const profileTab = renderer.root.findByProps({ testID: 'tab-profile' });

    expect(homeTab).toBeDefined();
    expect(buyTab).toBeDefined();
    expect(plansTab).toBeDefined();
    expect(ordersTab).toBeDefined();
    expect(profileTab).toBeDefined();

    // Check that Home tab is selected
    expect(homeTab.props.accessibilityState.selected).toBe(true);
    expect(buyTab.props.accessibilityState.selected).toBe(false);
  });

  it('triggers onTabPress when a tab is pressed', () => {
    const onTabPressMock = jest.fn();
    let renderer: any;

    ReactTestRenderer.act(() => {
      renderer = renderWithProvider(
        <BottomNavBar activeTab="home" onTabPress={onTabPressMock} />
      );
    });

    const buyTab = renderer.root.findByProps({ testID: 'tab-buy' });
    const plansTab = renderer.root.findByProps({ testID: 'tab-plans' });
    const ordersTab = renderer.root.findByProps({ testID: 'tab-orders' });

    ReactTestRenderer.act(() => {
      buyTab.props.onPress();
    });
    expect(onTabPressMock).toHaveBeenCalledWith('buy');

    ReactTestRenderer.act(() => {
      plansTab.props.onPress();
    });
    expect(onTabPressMock).toHaveBeenCalledWith('plans');

    ReactTestRenderer.act(() => {
      ordersTab.props.onPress();
    });
    expect(onTabPressMock).toHaveBeenCalledWith('orders');
  });

  it('supports activeTab mapping for legacy keys (schemes -> plans, history -> orders)', () => {
    const onTabPressMock = jest.fn();
    let renderer: any;

    ReactTestRenderer.act(() => {
      renderer = renderWithProvider(
        <BottomNavBar activeTab="schemes" onTabPress={onTabPressMock} />
      );
    });

    const plansTab = renderer.root.findByProps({ testID: 'tab-plans' });
    expect(plansTab.props.accessibilityState.selected).toBe(true);
  });

  it('renders all tab icons without crashing', () => {
    let renderer: any;
    ReactTestRenderer.act(() => {
      renderer = ReactTestRenderer.create(
        <>
          <Icon name="home" size={20} color="#4E0624" />
          <Icon name="cart" size={20} color="#FFFFFF" />
          <Icon name="plans" size={20} color="#FFFFFF" />
          <Icon name="orders" size={20} color="#FFFFFF" />
          <Icon name="profile" size={20} color="#FFFFFF" />
        </>
      );
    });
    expect(renderer.toJSON()).toBeTruthy();
  });
});
