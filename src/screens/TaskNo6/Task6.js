import React from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../context/theme_context';
import Title from '../../components/Title';
import CustomFlatList from '../../utils/CustomFlatList';
import RichText from './RichText';
const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const Task6 = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  const allTasks = ['RichText', 'FileUploaderScreen'];

  const handlePress = (item) => {
    navigation.navigate(item);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title
        title="Task 6"
        icon="home"
        onPress={() => navigation.navigate('Home')}
      />

      <View style={styles.listWrapper}>
        <CustomFlatList allTasks={allTasks} onPress={handlePress} />
      </View>
    </View>
  );
};

export default Task6;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: width < 400 ? 15 : 25,
    paddingVertical: height < 700 ? 40 : 60,
  },
  listWrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: isTablet ? 40 : 20,
  },
});
