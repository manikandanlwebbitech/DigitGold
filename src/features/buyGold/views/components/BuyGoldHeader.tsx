/**
 * DigitGold - Buy Gold Header Component
 * Matches the reference Image:
 * Left: Back arrow (wine) + "Buy Gold & Payment" (bold wine)
 * Right: Notification indicator + Avatar circle "M"
 */

import React from 'react';
import { AppHeader } from '../../../../components/AppHeader';

export interface BuyGoldHeaderProps {
  onBack?: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export const BuyGoldHeader: React.FC<BuyGoldHeaderProps> = ({
  onBack,
  onNotificationPress,
  onProfilePress,
}) => {
  return (
    <AppHeader
      title="Buy Gold & Payment"
      showBack={true}
      onBack={onBack}
      onNotificationPress={onNotificationPress}
      onProfilePress={onProfilePress}
    />
  );
};

export default BuyGoldHeader;
