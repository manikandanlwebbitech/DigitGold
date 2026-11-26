/**
 * DigitGold - Gold Savings Schemes Header Component
 * Matches the unified Home-style header:
 * Left: Back arrow (wine) + "Gold Savings Schemes" (bold wine)
 * Right: Notification bell with red dot + Avatar circle "M"
 */

import React from 'react';
import { AppHeader } from '../../../../components/AppHeader';

export interface SchemesHeaderProps {
  onBack?: () => void;
  onHelpPress?: () => void;
}

export const SchemesHeader: React.FC<SchemesHeaderProps> = ({
  onBack,
}) => {
  return (
    <AppHeader
      title="Gold Savings Schemes"
      showBack={true}
      onBack={onBack}
    />
  );
};

export default SchemesHeader;
