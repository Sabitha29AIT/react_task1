import React, { useRef, useState } from 'react';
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
  Dimensions,
} from 'react-native';
import Title from '../../components/Title';
import { RichEditor, RichToolbar, actions } from 'react-native-pell-rich-editor';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../../context/theme_context';
const screenHeight = Dimensions.get('window').height;

const RichTextEditorScreen = ({ navigation }) => {
  const richText = useRef();
  const [content, setContent] = useState('');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [bgImage, setBgImage] = useState(null);
   const { theme } = useTheme();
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
    navigation.navigate('PreviewScreen');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.centeredContent}>

            <Title title={'RichText'} icon="arrow-back" onPress={() => navigation.goBack()} />


          <ImageBackground
            source={bgImage ? { uri: bgImage } : null}
            style={[styles.editorWrapper, { backgroundColor: bgColor, height: screenHeight * 0.4 }]}
            imageStyle={{ borderRadius: 8 }}
            resizeMode="cover"
          >
            <RichEditor
              ref={richText}
              onChange={setContent}
              placeholder="Start typing..."
              style={{ flex: 1, padding: 10 }}
              editorStyle={{
                backgroundColor: 'transparent',
                color: '#000',
                placeholderColor: '#888',
                cssText: 'body { font-size: 16px; }',
              }}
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

          <View style={styles.buttonContainer}>
            <Button title="Pick Background Image" onPress={pickBackgroundImage} />
          </View>
          <View style={styles.buttonContainer}>
            <Button title="Save Post & Preview" onPress={handleSave} />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default RichTextEditorScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f0',padding:20 },
  scrollContent: {
    paddingVertical: 16,
   paddingHorizontal:16
   
  },
  centeredContent: {
    width: '95%',
    maxWidth: 600,
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold',
     marginBottom: 12 },
  editorWrapper: {
     borderWidth: 1, 
     borderColor: '#ddd', 
     borderRadius: 8, 
     marginBottom: 10, 
     overflow: 'hidden' },
  toolbar: {
     backgroundColor: '#fafafa', 
     borderTopWidth: 1,
      borderColor: '#ddd', 
      marginBottom: 10 },
  colorRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between',
     marginVertical: 10 },
  colorBox: { 
    width: 40, 
    height: 40, 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#ddd' },
  buttonContainer: {
    marginVertical: 5,
  },
});