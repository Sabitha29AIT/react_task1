import React, { useRef, useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { RichEditor, RichToolbar, actions } from 'react-native-pell-rich-editor';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

const RichTextScreen = () => {
  const richText = useRef();
  const [content, setContent] = useState('');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [bgImage, setBgImage] = useState(null);
  const [savedData, setSavedData] = useState(null);


  const pickBackgroundImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) setBgImage(result.assets[0].uri);
  };


  const handleSave = async () => {
    const html = await richText.current?.getContentHtml();
    const data = { html, bgColor, bgImage };
    await AsyncStorage.setItem('savedRichText', JSON.stringify(data));
    setSavedData(data); 
    Alert.alert('Saved!', 'Your post has been saved.');
  };

  useEffect(() => {
    const loadSaved = async () => {
      const data = await AsyncStorage.getItem('savedRichText');
      if (data) setSavedData(JSON.parse(data));
    };
    loadSaved();
  }, []);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView>
        <Text style={styles.title}>Create a New Post</Text>

    
        <ImageBackground
          source={bgImage ? { uri: bgImage } : null}
          style={[styles.editorWrapper, { backgroundColor: bgColor }]}
          imageStyle={{ borderRadius: 8 }}
        >
          <RichEditor
            ref={richText}
            onChange={setContent}
            placeholder="Start typing..."
            style={{ minHeight: 200, padding: 10 }}
          />
        </ImageBackground>

        <RichToolbar
          editor={richText}
          actions={[
            actions.setBold,
            actions.setItalic,
            actions.setUnderline,
            actions.heading1,
            actions.insertBulletsList,
            actions.insertOrderedList,
            actions.undo,
            actions.redo,
          ]}
          style={styles.toolbar}
        />

    
        <View style={styles.colorRow}>
          {['#ffffff', '#f8f9fa', '#e3f2fd', '#fff9c4', '#ffebee'].map(color => (
            <TouchableOpacity
              key={color}
              style={[styles.colorBox, { backgroundColor: color }]}
              onPress={() => setBgColor(color)}
            />
          ))}
        </View>

        <Button title="Pick Background Image" onPress={pickBackgroundImage} />
        <Button title="Save Post" onPress={handleSave} />

        {savedData && (
          <>
            <Text style={styles.previewTitle}>Preview</Text>
            <ImageBackground
              source={savedData.bgImage ? { uri: savedData.bgImage } : null}
              style={[styles.editorWrapper, { backgroundColor: savedData.bgColor }]}
              imageStyle={{ borderRadius: 8 }}
            >
              <Text style={styles.previewText}>{savedData.html.replace(/<[^>]+>/g, '')}</Text>
            </ImageBackground>
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RichTextScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  editorWrapper: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginBottom: 10, padding: 10 },
  toolbar: { backgroundColor: '#fafafa', borderTopWidth: 1, borderColor: '#ddd', marginBottom: 10 },
  colorRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 10 },
  colorBox: { width: 40, height: 40, borderRadius: 8, borderWidth: 1, borderColor: '#ddd' },
  previewTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  previewText: { fontSize: 16, lineHeight: 22 },
});
