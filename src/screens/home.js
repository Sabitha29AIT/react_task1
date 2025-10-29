// screens/Home.js
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';
import { STRING_KEYS } from '../constants/strings';
import TaskList from '../utils/taskList';
import Title from '../components/Title';

const Home = ({ navigation }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title
        title={STRING_KEYS.HOME_TITLE}
        icon="settings-outline"
        onPress={() => navigation.navigate('Settings')}
      />
      <TaskList />
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
});
