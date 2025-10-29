import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';

const AppButton = ({ textKey, icon, onPress, style }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: theme.colors.primary }, style]}
      onPress={onPress}
    >
      {textKey != null && (
        <Text style={[styles.text, { color: theme.colors.buttonText }]}>
          {getString(textKey, language)}
        </Text>
      )}
      {icon && <Ionicons name={icon} size={26} color={theme.colors.buttonText} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 8,
  },
  text: {
    fontSize: 16,
    marginRight: 8,
  },
});

export default AppButton;
