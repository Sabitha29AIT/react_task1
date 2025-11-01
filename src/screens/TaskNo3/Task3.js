import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import Card from '../../components/Card';
import { useTheme } from '../../context/theme_context';
import Title from '../../components/Title';
import { STRING_KEYS } from '../../constants/strings';
import { Ionicons } from '@expo/vector-icons';
import CustomFlatList from '../../utils/CustomFlatList';
const Task3 = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const allTasks = ['TextEditor', 'Counter', 'Form','API'];

  const handlePress = (item) => {
    navigation.navigate(item);
  };

  return (
     <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
     <Title title="Task 3" icon={"home"} onPress ={
          () =>{
            navigation.navigate("Home");
          }
        } /> 

    <CustomFlatList allTasks={allTasks} onPress={handlePress}/>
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
  
});
