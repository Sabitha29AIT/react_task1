import React from 'react';
import { StyleSheet, Text, View, Switch, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';
import { STRING_KEYS } from '../constants/strings';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import Title from '../components/Title';
import Footer from '../components/footer'; 
const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();
  const isDarkMode = theme.mode === 'dark';
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
     
      <Title title={STRING_KEYS.SETTINGS_TITLE} icon={"home"} onPress ={
          () =>{
            navigation.goBack();
          }
        } /> 

  
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={[styles.text, { color: theme.colors.text }]}>
            {getString(STRING_KEYS.THEME_TOGGLE, language)}
          </Text>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: '#767577', true: '#e8ff81ff' }}
            thumbColor={isDarkMode ? '#f5dd4b' : '#f4f3f4'}
          />
        </View>

        <TouchableOpacity style={styles.row} onPress={toggleLanguage}>
          <Text style={[styles.text, { color: theme.colors.text }]}>
            {getString(STRING_KEYS.LANGUAGE, language)}
          </Text>
          <Text style={[styles.value, { color: theme.colors.text }]}>
            {language === 'en' ? 'English' : 'தமிழ்'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.row}
          onPress={() => alert(getString(STRING_KEYS.ABOUT_MESSAGE, language))}>
          <Text style={[styles.text, { color: theme.colors.text }]}>
            {getString(STRING_KEYS.ABOUT, language)}
          </Text>
        </TouchableOpacity>

      </View>


      <Footer  />
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between', // 🔹 ensures footer stays at bottom
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  backButton: {
    marginRight: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    flex: 1, // 🔹 allows content to take available space
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
  },
  text: {
    fontSize: 18,
  },
  value: {
    fontSize: 16,
    opacity: 0.7,
  },
});
