import React from 'react';
import { StyleSheet, TextInput, Text, View } from 'react-native';
import { useTheme } from '../context/theme_context';
import { getString } from '../i18n/strings';

const TextField = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  language = 'en',
}) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={[styles.label, { color: theme.colors.text }]}>
          {getString(label, language)}
        </Text>
      ) : null}

      <TextInput
        style={[
          styles.input,
          {
            color: theme.colors.text,
            borderColor: error ? 'red' : theme.colors.border,
          },
        ]}
        placeholder={getString(placeholder, language)}
        placeholderTextColor={theme.colors.placeholder || '#888'}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

export default TextField;

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 16,
    padding: 12,
  },
  error: {
    color: 'red',
    marginTop: 6,
    fontSize: 14,
  },
});
