import React, { useEffect } from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/context/theme_context';
import { LanguageProvider } from './src/context/language_context';
import { UserProvider } from './src/context/user_context';
import messaging from '@react-native-firebase/messaging';
import { Alert, Platform } from 'react-native';

export default function App() {

  useEffect(() => {
    const requestUserPermission = async () => {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('Authorization status:', authStatus);
        const fcmToken = await messaging().getToken();
        console.log('FCM Token:', fcmToken);
        // You can save the token to backend here
      } else {
        console.log('Notification permission denied');
      }
    };

    // Only request on iOS or Android 13+
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      requestUserPermission();
    }
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <UserProvider>
          <AppNavigator />
        </UserProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
