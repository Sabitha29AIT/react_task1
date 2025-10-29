import AsyncStorage from '@react-native-async-storage/async-storage';
import { themeVal, lang } from '../constants/preferenses';

export const saveTheme = async (themeMode, language) => {
  try {
    await AsyncStorage.setItem(themeVal, themeMode);
  } catch (error) {
    console.error('Error saving preferences:', error);
  }
};

export const saveLang = async (themeMode, language) => {
  try {

    await AsyncStorage.setItem(lang, language);
  } catch (error) {
    console.error('Error saving preferences:', error);
  }
};

