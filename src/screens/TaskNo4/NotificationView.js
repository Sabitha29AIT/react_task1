// utils/TaskList.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../context/theme_context';
import { useLanguage } from '../../context/language_context';
import { getString } from '../../i18n/strings';
import Notification from '../../utils/Notification';
import Title from '../../components/Title';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const initialTasks = [
  new Notification('1', 'Task 1', 'is completed', true),
  new Notification('2', 'Task 2', 'is completed', true),
  new Notification('3', 'Task 3', 'is completed', false),
  new Notification('4', 'Task 4', 'is completed', false),
  new Notification('5', 'Task 5', 'is completed', false),
  new Notification('6', 'Task 6', 'is completed', false),
];

const NotificationView = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { language } = useLanguage();
  

  const [tasks, setTasks] = useState(initialTasks);

  const handlePress = (item) => {
    Alert.alert(
      item.notificationTitle,
     item.description
    );
  };

  const handleDelete = (item) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${item.notificationTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
            setTasks((prevTasks) =>
              prevTasks.filter((t) => t.notificationid !== item.notificationid)
            );
          }
        },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.tileContainer, { backgroundColor: theme.colors.listTile }]}
      onPress={() => handlePress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.row}>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: theme.colors.text }]}>{item.notificationTitle}</Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary || theme.colors.text }]}>
            {item.description}
          </Text>
        </View>

        <TouchableOpacity onPress={() => handleDelete(item)} style={styles.iconContainer}>
          <Ionicons name="trash" size={22} color={theme.colors.icon || 'red'} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title
        title="Notification"
        icon="arrow-back"
        onPress={() => navigation.navigate('Task4')}
      />

      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.notificationid.toString()}
        ItemSeparatorComponent={() => <View style={{ height: 20 }} />}
        contentContainerStyle={{ paddingBottom: 30 }}
      />
    </View>
  );
};

export default NotificationView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  tileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    marginVertical: 6,
    marginHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.8,
    marginTop: 2,
  },
  iconContainer: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
