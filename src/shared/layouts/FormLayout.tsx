import React, { ReactNode } from 'react';
import { ScrollView, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { KeyboardLayout } from './KeyboardLayout';

export interface FormLayoutProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  keyboardVerticalOffset?: number;
}

export const FormLayout: React.FC<FormLayoutProps> = ({
  children,
  style,
  contentContainerStyle,
  keyboardVerticalOffset = 0,
}) => {
  return (
    <KeyboardLayout keyboardVerticalOffset={keyboardVerticalOffset} style={style}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, contentContainerStyle]}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled={true}
        scrollEventThrottle={16}
        canCancelContentTouches={true}
        bounces={true}
        overScrollMode="always"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </KeyboardLayout>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
  },
});

export default FormLayout;
