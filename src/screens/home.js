import React from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';
import { STRING_KEYS } from '../constants/strings';
import TaskList from '../utils/taskList';
import Title from '../components/Title';
import TaskDetails from '../utils/TaskDetails';
import { useUserContext } from '../context/user_context';

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const Home = ({ navigation }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const { user } = useUserContext();

  const allTasks = [
    new TaskDetails('1', 'Task 1', true),
    new TaskDetails('2', 'Task 2', true),
    new TaskDetails('3', 'Task 3', false),
    new TaskDetails('4', 'Task 4', false),
    new TaskDetails('5', 'Task 5', false),
    new TaskDetails('6', 'Task 6', false),
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title
        title={STRING_KEYS.HOME_TITLE}
        icon="settings-outline"
        onPress={() => navigation.navigate('Settings')}
      />

      <View style={styles.headerContainer}>
        <Text style={[styles.text, { color: theme.colors.text }]}>
          Hello, {user?.name ? user.name : 'Guest'}!
        </Text>
      </View>

      <View style={styles.taskContainer}>
        <TaskList allTasks={allTasks} />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: width < 400 ? 15 : 25,
    paddingVertical: height < 700 ? 40 : 60,
  },
  headerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: isTablet ? 20 : 10,
  },
  text: {
    fontSize: isTablet ? 32 : 26,
    fontWeight: 'bold',
    textAlign: 'center',
    fontStyle:'italic'
  },
  taskContainer: {
    flex: 1,
   marginTop:50
  },
});
