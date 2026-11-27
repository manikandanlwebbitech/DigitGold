import React, { ReactNode } from 'react';
import { View, StyleSheet, StatusBar, StyleProp, ViewStyle, Image, ImageSourcePropType } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { backgroundImage } from '../../assets';

export interface ScreenLayoutProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  safeAreaEdges?: Edge[];
  bgImage?: ImageSourcePropType;
  statusBarStyle?: 'light-content' | 'dark-content';
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  children,
  style,
  safeAreaEdges = ['top', 'left', 'right'],
  bgImage = backgroundImage,
  statusBarStyle = 'dark-content',
}) => {
  return (
    <View style={styles.root}>
      {bgImage && (
        <Image
          source={bgImage}
          style={styles.bgImage}
          resizeMode="cover"
          pointerEvents="none"
        />
      )}
      <SafeAreaView style={[styles.safeArea, style]} edges={safeAreaEdges}>
        <StatusBar barStyle={statusBarStyle} />
        {children}
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: 'relative',
    backgroundColor: 'transparent',
  },
  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default ScreenLayout;
