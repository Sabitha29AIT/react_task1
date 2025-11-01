
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, ImageBackground, useWindowDimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RenderHtml from 'react-native-render-html';

const RichTextPreviewScreen = () => {
  const [data, setData] = useState(null);
  const { width } = useWindowDimensions();

  useEffect(() => {
    const loadData = async () => {
      const saved = await AsyncStorage.getItem('savedEditorData');
      if (saved) setData(JSON.parse(saved));
    };
    loadData();
  }, []);

  if (!data) return null;

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={data.bgImage ? { uri: data.bgImage } : null}
        style={[styles.previewWrapper, { backgroundColor: data.bgColor }]}
        imageStyle={{ borderRadius: 8 }}
      >
        <RenderHtml contentWidth={width - 32} source={{ html: data.html }} />
      </ImageBackground>
    </ScrollView>
  );
};

export default RichTextPreviewScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  previewWrapper: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10 },
});
