import { StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import Title from '../../components/Title';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/theme_context'; // ← use your custom theme hook

const TextEditor = () => {
  const [name, setName] = useState('');
  const navigation = useNavigation();
  const { theme } = useTheme(); // get theme object

  const handleChange = (text) => setName(text);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title
        title="Text Editing Page"
        icon="arrow-back"
        onPress={() => navigation.navigate('Task3')}
      />

      <View style={styles.inner}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.colors.card,
              color: theme.colors.text,
              borderColor: theme.colors.border,
            },
          ]}
          placeholder="Type something..."
          placeholderTextColor={theme.colors.placeholder || '#888'}
          value={name}
          onChangeText={handleChange}
        />
        <Text style={[styles.outputText, { color: theme.colors.text }]}>
          {name || 'Start typing above...'}
        </Text>
      </View>
    </View>
  );
};

export default TextEditor;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 18,
    padding: 12,
    marginBottom: 20,
  },
  outputText: {
    fontSize: 20,
    textAlign: 'center',
  },
});
