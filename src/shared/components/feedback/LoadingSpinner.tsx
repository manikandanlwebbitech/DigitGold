import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { color } from '../../../theme';

export interface LoadingSpinnerProps {
  message?: string;
  size?: 'small' | 'large';
  color?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message,
  size = 'large',
  color: spinnerColor = color.brand.primary,
}) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={size} color={spinnerColor} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
});

export default LoadingSpinner;
