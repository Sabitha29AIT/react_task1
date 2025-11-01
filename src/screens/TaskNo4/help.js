import React, { useState } from 'react';
import { View, FlatList, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../../context/theme_context';
import { useLanguage } from '../../context/language_context';
import { getString } from '../../i18n/strings';
import Title from '../../components/Title';
import ReusableModal from '../../components/ReusableModal';
import { STRING_KEYS } from '../../constants/strings';
const helpTopics = [
  { id: '1', titleKey: STRING_KEYS.HELP_TOPIC_1_TITLE, contentKey: STRING_KEYS.HELP_TOPIC_1_CONTENT },
  { id: '2', titleKey: STRING_KEYS.HELP_TOPIC_2_TITLE, contentKey: STRING_KEYS.HELP_TOPIC_2_CONTENT },
  { id: '3', titleKey: STRING_KEYS.HELP_TOPIC_3_TITLE, contentKey: STRING_KEYS.HELP_TOPIC_3_CONTENT },
  { id: '4', titleKey: STRING_KEYS.HELP_TOPIC_4_TITLE, contentKey: STRING_KEYS.HELP_TOPIC_4_CONTENT },
  { id: '5', titleKey: STRING_KEYS.HELP_TOPIC_5_TITLE, contentKey: STRING_KEYS.HELP_TOPIC_5_CONTENT },
];

const HelpScreen = ({ navigation }) => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [selectedTopic, setSelectedTopic] = useState(null);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.itemContainer, { backgroundColor: theme.colors.listTile }]}
      onPress={() => setSelectedTopic(item)}
    >
      <Text style={[styles.itemText, { color: theme.colors.text }]}>
        {getString(item.titleKey, language)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title
        title={"Help"}
        icon="arrow-back"
        onPress={() => navigation.goBack()}
      />

      <FlatList
        data={helpTopics}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        contentContainerStyle={{ paddingBottom: 30 }}
      />

      {selectedTopic && (
        <ReusableModal
          visible={!!selectedTopic}
          onClose={() => setSelectedTopic(null)}
          titleKey={selectedTopic.titleKey}
          contentKey={selectedTopic.contentKey}
        />
      )}
    </View>
  );
};

export default HelpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    paddingVertical: 50,
  },
  itemContainer: {
    padding: 36,
    borderRadius: 22,
    elevation: 1,
  },
  itemText: {
    fontSize: 18,
    fontWeight: '500',
    color:'white'
  },
});
