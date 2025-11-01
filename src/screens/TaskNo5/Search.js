import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/theme_context';
import Title from '../../components/Title';
import { useNavigation } from '@react-navigation/native';
import ErrorBoundary from '../../components/Errorboundary';

const ITEMS_PER_PAGE = 8;

const { width, height } = Dimensions.get('window');
const isTablet = width >= 768;

const SearchScreenContent = ({ onError }) => {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [allData, setAllData] = useState([]);
  const [visibleData, setVisibleData] = useState([]);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'https://jsonplaceholder.typicode.com/todos';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch data');
      const result = await response.json();
      setAllData(result);
      setVisibleData(result.slice(0, ITEMS_PER_PAGE));
      setHasMore(result.length > ITEMS_PER_PAGE);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err);
      onError(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ color: theme.colors.text, marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  if (error) throw error;

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text.trim() === '') {
      setVisibleData(allData.slice(0, page * ITEMS_PER_PAGE));
    } else {
      const filtered = allData.filter((item) =>
        item.title.toLowerCase().includes(text.toLowerCase())
      );
      setVisibleData(filtered.slice(0, page * ITEMS_PER_PAGE));
      setHasMore(filtered.length > page * ITEMS_PER_PAGE);
    }
  };

  const loadMore = () => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      const nextPage = page + 1;
      const newData = allData.slice(0, nextPage * ITEMS_PER_PAGE);
      setVisibleData(newData);
      setPage(nextPage);
      setHasMore(newData.length < allData.length);
      setLoadingMore(false);
    }, 800);
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          width: isTablet ? width / 2 - 40 : '100%',
        },
      ]}
    >
      <Text style={[styles.title, { color: theme.colors.text }]}>{item.title}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Title title="Search" icon="arrow-back" onPress={() => navigation.navigate('Task5')} />

      <View style={[styles.searchContainer, { borderColor: theme.colors.border || '#ccc' }]}>
        <Ionicons name="search" size={20} color={theme.colors.textSecondary} style={styles.icon} />
        <TextInput
          style={[styles.input, { color: theme.colors.text }]}
          placeholder="Search..."
          placeholderTextColor={theme.colors.textSecondary}
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={visibleData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={isTablet ? 2 : 1}
        columnWrapperStyle={isTablet ? { justifyContent: 'space-between' } : null}
        contentContainerStyle={{ paddingBottom: 30 }}
        ItemSeparatorComponent={() => <View style={{ height: 15 }} />}
        ListFooterComponent={
          hasMore ? (
            <TouchableOpacity
              style={[styles.loadMoreBtn, { backgroundColor: theme.colors.primary }]}
              onPress={loadMore}
            >
              {loadingMore ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.loadMoreText}>Load More</Text>
              )}
            </TouchableOpacity>
          ) : (
            <Text style={[styles.noMoreText, { color: theme.colors.textSecondary }]}>
              No more results
            </Text>
          )
        }
      />
    </View>
  );
};

const SearchScreen = () => {
  const [retryKey, setRetryKey] = useState(0);

  return (
    <ErrorBoundary onRetry={() => setRetryKey((prev) => prev + 1)}>
      <SearchScreenContent key={retryKey} onError={(err) => console.log('Error caught:', err)} />
    </ErrorBoundary>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: width < 400 ? 15 : 25,
    paddingTop: 20,
  },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 25,
  },
  icon: { marginRight: 8 },
  input: {
    flex: 1,
    fontSize: width < 400 ? 14 : 16,
    paddingVertical: 8,
  },
  card: {
    borderRadius: 12,
    padding: width < 400 ? 10 : 15,
    elevation: 2,
    marginBottom: 10,
  },
  title: { fontSize: width < 400 ? 13 : 15, fontWeight: '500' },
  loadMoreBtn: {
    alignSelf: 'center',
    marginTop: 20,
    paddingVertical: width < 400 ? 8 : 10,
    paddingHorizontal: width < 400 ? 15 : 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  loadMoreText: { color: '#fff', fontWeight: 'bold' },
  noMoreText: { textAlign: 'center', marginTop: 20 },
});
