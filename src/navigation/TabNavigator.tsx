import React from 'react';
import { BottomNavBar } from '../shared/components/navigation/BottomNavBar';
import type { TabKey, ScreenName } from './navigation.types';

export interface TabNavigatorProps {
  activeTab: TabKey;
  onTabPress: (tab: TabKey) => void;
}

export const TabNavigator: React.FC<TabNavigatorProps> = ({
  activeTab,
  onTabPress,
}) => {
  return (
    <BottomNavBar
      activeTab={activeTab}
      onTabPress={onTabPress}
    />
  );
};

export const mapTabToScreen = (tab: TabKey): ScreenName => {
  switch (tab) {
    case 'home':
      return 'Home';
    case 'buy':
      return 'BuyGold';
    case 'plans':
    case 'schemes':
      return 'GoldSavingsSchemes';
    case 'orders':
    case 'history':
      return 'GoldHistory';
    case 'family':
      return 'FamilyGroup';
    case 'profile':
      return 'ProfileSettings';
    default:
      return 'Home';
  }
};

export default TabNavigator;
