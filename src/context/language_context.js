import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveLang } from '../services/SharedPreferencesServices';
import { lang } from '../constants/preferenses';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const loadLanguagePref = async () => {
      try {
        const savedLang = await AsyncStorage.getItem(lang);
        if (savedLang) {
          setLanguage(savedLang);
        }
      } catch (error) {
        console.error('Error loading language:', error);
      }
    };
    loadLanguagePref();
  }, []);


  const toggleLanguage = async () => {
    try {
      const newLang = language === 'en' ? 'ta' : 'en';
      setLanguage(newLang);
      console.log(newLang);
      await saveLang(lang, newLang);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
