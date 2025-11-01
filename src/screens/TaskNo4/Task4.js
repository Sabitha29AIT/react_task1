import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import Card from '../../components/Card';
import { useTheme } from '../../context/theme_context';
import Title from '../../components/Title';
import { STRING_KEYS } from '../../constants/strings';
import { Ionicons } from '@expo/vector-icons';
import HelpScreen from './help';
import CustomFlatList from '../../utils/CustomFlatList';
const Task4 = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const allTasks = ['Form','NotificationView', 'HelpScreen'];

  const handlePress = (item) => {
    navigation.navigate(item);
  };

  return (
     <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
     <Title title="Task 4" icon={"home"} onPress ={
          () =>{
            navigation.navigate("Home");
          }
        } /> 

    <CustomFlatList allTasks={allTasks} onPress={handlePress}/>
    </View>
  );
};

export default Task4;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between', 
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  
});
