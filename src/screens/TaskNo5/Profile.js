import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useUserContext } from '../../context/user_context';
import TextField from '../../components/TextField';
import AppButton from '../../components/AppButton';
import Title from '../../components/Title';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/theme_context';
import { useLanguage } from '../../context/language_context';
import { getString } from '../../i18n/strings';
import { STRING_KEYS } from '../../constants/strings';
import { validateName, validateEmail } from '../../utils/Validation';

const Profile = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { user, onEdit } = useUserContext();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profile, setProfile] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setProfile(user.profile || '');
    }
  }, [user]);

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Denied', 'You need to allow photo access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfile(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    const nameErrorKey = validateName(name);
    const emailErrorKey = validateEmail(email);

    if (nameErrorKey || emailErrorKey) {
      setErrors({
        name: nameErrorKey ? getString(nameErrorKey.toUpperCase(), language) : '',
        email: emailErrorKey ? getString(emailErrorKey.toUpperCase(), language) : '',
      });
      return;
    }

    setErrors({});
    onEdit({ name, email, profile });
    Alert.alert('Success', 'Profile updated successfully!');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title title={'Profile'} icon="arrow-back" onPress={() => navigation.goBack()} />

      <View style={styles.content}>
        <TouchableOpacity onPress={handlePickImage} style={styles.imageContainer}>
          {profile ? (
            <Image source={{ uri: profile }} style={styles.profileImage} />
          ) : (
            <View style={[styles.placeholder, { borderColor: theme.colors.text }]}>
              <AppButton textKey={'img'} onPress={handlePickImage} />
            </View>
          )}
        </TouchableOpacity>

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
          onPress={handleSubmit}
          style={styles.buttonSpacing}
        />
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  placeholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSpacing: {
    marginTop: 32,
  },
});
