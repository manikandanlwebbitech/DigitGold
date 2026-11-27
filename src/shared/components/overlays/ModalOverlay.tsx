import React, { ReactNode } from 'react';
import { Modal, View, StyleSheet, TouchableWithoutFeedback, StyleProp, ViewStyle } from 'react-native';

export interface ModalOverlayProps {
  visible: boolean;
  onClose?: () => void;
  children: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}

export const ModalOverlay: React.FC<ModalOverlayProps> = ({
  visible,
  onClose,
  children,
  contentStyle,
}) => {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={[styles.content, contentStyle]}>{children}</View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '100%',
    maxWidth: 400,
    padding: 20,
  },
});

export default ModalOverlay;
