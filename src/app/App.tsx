import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { AppProvider } from './providers';
import { AppNavigator } from '../navigation/AppNavigator';

export function App(): React.JSX.Element {
  return (
    <AppProvider>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <AppNavigator />
      </View>
    </AppProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
