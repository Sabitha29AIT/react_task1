import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../screens/home';
import Settings from '../screens/settings';
import { STRING_KEYS } from '../constants/strings';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';
import { useTheme } from '../context/theme_context';
import TextEditor from '../screens/TextEditor';
import Task3 from '../screens/Task3';
import Counter from '../screens/Counter';
import SampleForm from '../screens/SampleForm';
import ApiListScreen from '../screens/ApiListScreen';

const Stack = createNativeStackNavigator();

function AppNavigator() {
    const {lang} = useLanguage();
    const {theme} = useTheme();
  return (
    <NavigationContainer>
     <Stack.Navigator initialRouteName="Home" screenOptions={{
    headerShown: false,
  }}>
        <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: getString(STRING_KEYS.HOME_TITLE, lang) }}
        />
        <Stack.Screen
          name="Settings"
          component={Settings}
          options={{ title: getString(STRING_KEYS.SETTINGS_TITLE, lang) }}
        />
         <Stack.Screen
          name="TextEditor"
          component={TextEditor}
          options={{ title: getString(STRING_KEYS.SETTINGS_TITLE, lang) }}
        />
        <Stack.Screen
          name="Task3"
          component={Task3}
          options={{ title: "Task3" }}
        />
        <Stack.Screen
          name="Counter"
          component={Counter}
          options={{ title: "Counter" }}
        />
        <Stack.Screen
          name="Form"
          component={SampleForm}
          options={{ title: "SampleForm" }}
        />
        <Stack.Screen
          name="API"
          component={ApiListScreen}
          options={{ title: "ApiListScreen" }}
          />
    </Stack.Navigator>
    
    </NavigationContainer>
  )
}

export default AppNavigator
