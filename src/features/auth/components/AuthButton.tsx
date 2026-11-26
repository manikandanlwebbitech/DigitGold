/**
 * DigitGold - Auth Action Button Component
 * Reusable implementation backed by the global Button component
 * Lightly purple background with clean gold color text
 */

import React from 'react';
import { Button } from '../../../components/Button';
import type { AuthButtonProps } from '../../../types/features/auth';

export const AuthButton: React.FC<AuthButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
}) => {
  return (
    <Button
      title={title}
      onPress={onPress}
      loading={loading}
      disabled={disabled}
      fullWidth
      size="lg"
      style={{ marginTop: 14 }}
    />
  );
};
