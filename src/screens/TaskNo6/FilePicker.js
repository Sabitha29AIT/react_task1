import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Image,
  Alert,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Ionicons } from '@expo/vector-icons';
import Title from '../../components/Title';
import { useTheme } from '../../context/theme_context';
const mockUploadApi = (file) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (file) {
        if (Math.random() < 0.8) {
          resolve({ success: true, message: `File ${file.name} uploaded successfully.` });
        } else {
          reject({ success: false, message: `Upload of ${file.name} failed due to server error.` });
        }
      } else {
        reject({ success: false, message: 'No file selected.' });
      }
    }, 2000);
  });
};

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const FileUploaderScreen = ({ navigation }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadMessage, setUploadMessage] = useState('');
   const { theme } = useTheme();
  const pickFile = async () => {
    try {
      setUploadMessage('');
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        setSelectedFile(file);
      }
    } catch (err) {
      console.error('Error picking document: ', err);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setUploadMessage('File removed.');
  };

  const uploadFile = async () => {
    if (!selectedFile) {
      Alert.alert('Error', 'Please select a file first.');
      return;
    }

    setLoading(true);
    setUploadMessage('Uploading...');

    try {
      const response = await mockUploadApi(selectedFile);
      setUploadMessage(response.message);
      setSelectedFile(null);
    } catch (error) {
      setUploadMessage(error.message || 'An unknown upload error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const FilePreview = () => {
    if (!selectedFile) return null;

    const isImage = selectedFile.mimeType && selectedFile.mimeType.startsWith('image/');
    const fileSize = formatFileSize(selectedFile.size || 0);

    return (
      <View style={styles.previewContainer}>
        <Text style={styles.previewHeader}>Selected File Preview</Text>
        <View style={styles.fileDetails}>
          {isImage ? (
            <Image
              source={{ uri: selectedFile.uri }}
              style={styles.thumbnail}
              onError={() => console.log('Error loading thumbnail')}
            />
          ) : (
            <Ionicons name="document-text-outline" size={36} color="#444" style={styles.thumbnailPlaceholder} />
          )}

          <View style={styles.textDetails}>
            <Text style={styles.fileName} numberOfLines={2}>
              {selectedFile.name}
            </Text>
            <Text style={styles.fileSize}>{fileSize}</Text>
          </View>

          <TouchableOpacity onPress={removeFile} style={styles.removeButton}>
            <Ionicons name="close-circle" size={24} color="#f44336" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={[styles.container,{ backgroundColor: theme.colors.background }]} contentContainerStyle={styles.content}>
     
<View style= {styles.titleContainer}>
 <Title title="File Upload Manager" icon="arrow-back" onPress={() => navigation.goBack()} />
      <View style={styles.centeredContent}>
    
        <TouchableOpacity style={styles.fullButton} onPress={pickFile} disabled={loading}>
          <Ionicons name="cloud-upload-outline" size={24} color="#fff" />
          <Text style={styles.buttonText}>
            {selectedFile ? 'Change File' : 'Select File (Image/Doc/Video)'}
          </Text>
        </TouchableOpacity>
        <FilePreview />
        <TouchableOpacity
          style={[styles.fullButton, { backgroundColor: '#007bff' }]}
          onPress={uploadFile}
          disabled={!selectedFile || loading}
        >
          {loading ? (
            <>
              <ActivityIndicator size="small" color="#fff" />
              <Text style={styles.buttonText}> Uploading... </Text>
            </>
          ) : (
            <>
              <Ionicons name="cloud-done-outline" size={24} color="#fff" />
              <Text style={styles.buttonText}>Upload File</Text>
            </>
          )}
        </TouchableOpacity>
        {uploadMessage ? (
          <Text
            style={[
              styles.message,
              { color: uploadMessage.includes('success') ? 'green' : 'red' },
            ]}
          >
            {uploadMessage}
          </Text>
        ) : null}
      </View>
      </View>
    </ScrollView>
  );
};

export default FileUploaderScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingVertical: 30, alignItems: 'center' },
  centeredContent: {
    alignItems: 'center',
    width: '100%',
  },
   titleContainer: {
   padding:30,
    width: '100%',
  },
  fullButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff9800',
    paddingVertical: 15,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',
  },
  buttonText: {
    marginLeft: 10,
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  previewContainer: {
    width: '80%',
    padding: 15,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
    borderColor: '#ddd',
    borderWidth: 1,
    marginVertical: 10,
    alignSelf: 'center',
  },
  previewHeader: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#555',
    textAlign: 'center',
  },
  fileDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#eee',
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 4,
    marginRight: 10,
    resizeMode: 'cover',
  },
  thumbnailPlaceholder: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginRight: 10,
  },
  textDetails: { 
  flex: 1, 
  marginRight: 10 
  },
  fileName: { 
  fontSize: 14, 
  fontWeight: 'bold', 
  color: '#333' 
  },
  fileSize: { 
  fontSize: 12,
   color: '#666', 
   marginTop: 2 
   },
  removeButton: { 
  padding: 5 
  },
  message: {
    textAlign: 'center',
    marginTop: 10,
    fontSize: 14,
    fontWeight: '500',
  },
});
