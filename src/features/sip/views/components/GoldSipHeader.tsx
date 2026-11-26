/**
 * DigitGold - Gold SIP Header Component
 * Matches the unified Home-style header:
 * Left: Back arrow (wine) + "Gold SIP" (bold wine)
 * Right: Notification bell with red dot + Avatar circle "M"
 */

import React from 'react';
import { AppHeader } from '../../../../components/AppHeader';

export interface GoldSipHeaderProps {
  onBack?: () => void;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export const GoldSipHeader: React.FC<GoldSipHeaderProps> = ({
  onBack,
  onNotificationPress,
  onProfilePress,
}) => {
  return (
    <AppHeader
      title="Gold SIP"
      showBack={true}
      onBack={onBack}
      onNotificationPress={onNotificationPress}
      onProfilePress={onProfilePress}
    />
  );
};

export default GoldSipHeader;
