import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import Card from '../components/Card';
import { useTheme } from '../context/theme_context';
import Title from '../components/Title';
import { STRING_KEYS } from '../constants/strings';
import { Ionicons } from '@expo/vector-icons';
const Task3 = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const allTasks = ['TextEditor', 'Counter', 'Form','API'];

  const handlePress = (item) => {
    navigation.navigate(item);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => handlePress(item)} activeOpacity={0.8}>
      <Card>
        <View style={styles.cardContent}>
          <Text style={[styles.taskText, { color: theme.colors.text }]}>{item}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
     <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
     <Title title="Task 3" icon={"home"} onPress ={
          () =>{
            navigation.navigate("Home");
          }
        } /> 

      <FlatList
        data={allTasks}
        renderItem={renderItem}
        // numColumns={2}
        keyExtractor={(item) => item}
        
        ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
        contentContainerStyle={styles.flatListContainer}
      />
    </View>
  );
};

export default Task3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between', 
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  flatListContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 10,
    paddingHorizontal:20,
    paddingVertical:30
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  cardContent: {
    width: 80, // adjust card width
    height: 20, // adjust card height
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskText: {
    fontSize: 17,
    fontWeight: '500',
    textAlign: 'center',
  },
});
