import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet, Modal ,Image} from 'react-native';
import { useTheme } from '../../context/theme_context';
import { getString } from '../../i18n/strings';
import { STRING_KEYS } from '../../constants/strings';
import { useLanguage } from '../../context/language_context';
import Title from '../../components/Title';
import { useNavigation } from '@react-navigation/native';
const AppModal = ({ visible, onClose, message, language }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalText}>{getString(message, language)}</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>{getString(STRING_KEYS.CLOSE, language)}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const ApiListScreen = () => {
  const { theme } = useTheme();
  const {language} = useLanguage(); 

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
const navigation = useNavigation();
  useEffect(() => {
  
    const fetchData = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1500)); 
        const response = await fetch('https://fake-json-api.mock.beeceptor.com/users');
        const result = await response.json();
        console.log(result);
        setData(result.slice(0, 10));
      } catch (err) {
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

 const renderItem = ({ item }) => (
  <View style={[styles.card, { backgroundColor: theme.colors.card }]}>
   
    <Text style={[styles.title, { color: theme.colors.text }]}>{item.name}</Text>
     <Text style={[styles.email, { color: theme.colors.text }]}>{item.email}</Text>
  </View>
);


  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ color: theme.colors.text }}>{getString(STRING_KEYS.LOADING, language)}</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={{ color: theme.colors.error }}>{error}</Text>
        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Text style={[styles.retryText, { color: theme.colors.primary }]}>
            {getString(STRING_KEYS.RETRY, language)}
          </Text>
        </TouchableOpacity>

        <AppModal
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          message={STRING_KEYS.ERROR_MESSAGE}
          language={language}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
     <Title
        title="API"
        icon="arrow-back"
        onPress={() => navigation.navigate('Task3')}
      />
      <Text style ={styles.text}>Users</Text>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ItemSeparatorComponent={() => <View style={{ height:30 }} />}
        contentContainerStyle={{ paddingBottom: 28 }}
      />
    </View>
  );
};

export default ApiListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,padding: 30,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    borderRadius: 8,
    padding: 15,
    elevation: 2,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
    fontWeight: '300',
    marginBottom: 5,
  },
  body: {
    fontSize: 14,
  },
  retryText: {
    marginTop: 10,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 250,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 15,
  },
  closeButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
   image: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
});
