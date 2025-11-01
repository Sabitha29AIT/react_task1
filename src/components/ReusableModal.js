import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';

const ReusableModal = ({ visible, onClose, titleKey, contentKey }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalContainer, { backgroundColor: theme.colors.card }]}>
          
        
          <TouchableOpacity style={styles.closeIconContainer} onPress={onClose}>
            <Ionicons name="close" size={24} color={'red'} />
          </TouchableOpacity>

          <Text style={[styles.title, { color: theme.colors.text }]}>
            {getString(titleKey, language)}
          </Text>

          <Text style={[styles.content, { color: theme.colors.text }]}>
            {getString(contentKey, language)}
          </Text>

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '85%',
    borderRadius: 26,
    padding: 30,
    position: 'relative',
  },
  closeIconContainer: {
    position: 'absolute',
    top: 12,
    right: 12,
    padding: 6,
    zIndex: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 22,
    textAlign: 'center',
  },
  content: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'justify',
  },
});

export default ReusableModal;
