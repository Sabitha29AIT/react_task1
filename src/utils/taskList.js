// utils/TaskList.js
import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';
import { STRING_KEYS } from '../constants/strings';
import Card from '../components/Card';
import TaskDetails from './TaskDetails';
import TextEditor from '../screens/TextEditor';
import { useNavigation } from '@react-navigation/native';
const allTasks = [
  new TaskDetails('1', 'Task 1', true),
  new TaskDetails('2', 'Task 2', true),
  new TaskDetails('3', 'Task 3', false),
  new TaskDetails('4', 'Task 4', false),
  new TaskDetails('5', 'Task 5', false),
  new TaskDetails('6', 'Task 6', false),
];

const TaskList = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { language } = useLanguage();

  const handlePress = (item) => {
    if(item.taskNo == '3'){
      navigation.navigate("Task3")
    }
    else{
    Alert.alert(
      getString(item.taskName, language) || item.taskName,
      item.completedStatus == true ? "Task is completed" : "Task is pending"
    );
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => handlePress(item)}>
      <Card>
        <View style={styles.itemColumn}>
          <Text style={[styles.taskText, { color: theme.colors.text }]}>
            {item.taskName}
          </Text>
         
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={{ paddingHorizontal: 8 }}>
      <Text
        style={{
          fontSize: 19,
          fontWeight: 'bold',
          paddingBottom: 20,
          paddingHorizontal: 8,
          color: theme.colors.text,
        }}
      >
        {getString(STRING_KEYS.TASK_TEXT, language)}
      </Text>
      <FlatList
        data={allTasks}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{justifyContent:"space-around" }}
        keyExtractor={(item) => item.taskNo.toString()}
        ItemSeparatorComponent={() => <View style={{ height: 26 ,width:26}} />}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
};

export default TaskList;

const styles = StyleSheet.create({
  
  itemColumn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  taskText: {
    fontSize: 17,
  },
});
