import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, ScrollView, ImageBackground, View, Dimensions, useWindowDimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RenderHtml from 'react-native-render-html'; 
import Title from '../../components/Title';
const screenHeight = Dimensions.get('window').height;

const PreviewScreen = ({ navigation }) => { 
  const { width } = useWindowDimensions();
  const [savedData, setSavedData] = useState(null);

  useEffect(() => {
    const loadSaved = async () => {
      const data = await AsyncStorage.getItem('savedRichText');
      if (data) setSavedData(JSON.parse(data));
    };
    loadSaved();
  }, []);

  if (!savedData) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const tagsStyles = {
    body: {
      whiteSpace: 'normal',
      color: '#000',
      padding: 0,
      margin: 0,
    },
    h1: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    p: { fontSize: 16, lineHeight: 24, marginBottom: 8 },
  };

  return (
    <View style={styles.mainContainer}> 
      
      <Title 
        title={'RichText Preview'} 
        icon="arrow-back" 
        onPress={() => navigation.goBack()} 
        style={styles.titleComponent} 
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.centeredContent}>
          <ImageBackground
            source={savedData.bgImage ? { uri: savedData.bgImage } : null}
            style={[styles.imageBackground, { backgroundColor: savedData.bgColor }]}
            imageStyle={{ borderRadius: 12 }}
            resizeMode="cover"
          >
            <ScrollView contentContainerStyle={styles.contentContainer}>
              {savedData.html ? (
                <RenderHtml
                  contentWidth={width * 0.9}
                  source={{ html: savedData.html }}
                  tagsStyles={tagsStyles}
                />
              ) : (
                <Text style={styles.fallbackText}>No content to display.</Text>
              )}
            </ScrollView>
          </ImageBackground>
        </View>
      </ScrollView>
    </View>
  );
};

export default PreviewScreen;

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#faffc6ff',
    padding:30
  },
  
  titleComponent: {
    paddingHorizontal: 16,
  },
  
  scrollContent: {
    paddingVertical: 16,
    alignItems: 'center', 
    flexGrow: 1,
  },
  
  centeredContent: {
    width: '90%', 
    maxWidth: 600, 
    alignItems: 'center', 
  },

  imageBackground: {
    width: '100%', 
    minHeight: screenHeight * 0.5, 
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },

  contentContainer: { 
    flexGrow: 1, 
    padding: 16,
  },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#faffc6ff' },
  fallbackText: { fontSize: 18, color: '#888' },
});