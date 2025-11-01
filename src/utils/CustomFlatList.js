
import React from 'react';
import {StyleSheet,Text, View,FlatList,TouchableOpacity,
} from 'react-native';
import { useTheme } from '../context/theme_context';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';
import { STRING_KEYS } from '../constants/strings';
import Card from '../components/Card';
import { useNavigation } from '@react-navigation/native';

const CustomFlatList = ({ allTasks, onPress }) => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { language } = useLanguage();

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => onPress(item)}>
      <Card>
        <View style={styles.itemColumn}>
          <Text style={[styles.taskText, { color: theme.colors.text }]}>
            {item}
          </Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={allTasks}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default CustomFlatList;

const styles = StyleSheet.create({
  container: {
    flex: 1,                  
    alignItems: 'stretch',     
    justifyContent: 'flex-start', 
    paddingHorizontal: 8,
    backgroundColor: 'transparent',
  },
  listContent: {
    paddingTop: 10,           
    paddingBottom: 10,
  },
  itemColumn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  taskText: {
    fontSize: 17,
  },
});
