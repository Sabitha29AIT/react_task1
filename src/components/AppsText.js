import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';

const AppsText = ({ textKey, style }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <Text style={[styles.text, { color: theme.colors.text }, style]}>
      {getString(textKey, language)}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
  },
});

export default AppsText;
