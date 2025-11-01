import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Title from '../../components/Title';
import AppButton from '../../components/AppButton';
import TextField from '../../components/TextField';
import { useTheme } from '../../context/theme_context';
import { validateName, validateEmail } from '../../utils/Validation';
import { getString } from '../../i18n/strings';
import { STRING_KEYS } from '../../constants/strings';
import { useLanguage } from '../../context/language_context';
const SampleForm = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const {language} = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    const nameErrorKey = validateName(name);
    const emailErrorKey = validateEmail(email);

    if (nameErrorKey || emailErrorKey) {
      setErrors({
        name: nameErrorKey
          ? getString(nameErrorKey.toUpperCase(), language)
          : '',
        email: emailErrorKey
          ? getString(emailErrorKey.toUpperCase(), language)
          : '',
      });
    } else {
      setErrors({});
      alert('Form submitted successfully!');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title
        title={getString(STRING_KEYS.FORM_TITLE, language)}
        icon="arrow-back"
        onPress={() => navigation.goBack()}
      />

      <View style={styles.content}>
        <TextField
          label={STRING_KEYS.NAME_PLACEHOLDER}
          placeholder={STRING_KEYS.NAME_PLACEHOLDER}
          value={name}
          onChangeText={setName}
          error={errors.name}
          language={language}
        />

        <TextField
          label={STRING_KEYS.EMAIL_PLACEHOLDER}
          placeholder={STRING_KEYS.EMAIL_PLACEHOLDER}
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          keyboardType="email-address"
          autoCapitalize="none"
          language={language}
        />

        <AppButton
          textKey={getString(STRING_KEYS.SUBMIT_BUTTON, language)}
          onPress={handleSubmit} style={styles.buttonSpacing}
        />
      </View>
    </View>
  );
};

export default SampleForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
   buttonSpacing: {
    marginTop: 32, // Adjust spacing here
  },
});
