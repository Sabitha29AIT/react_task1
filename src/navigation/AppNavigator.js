import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from '../screens/home';
import Settings from '../screens/settings';
import { STRING_KEYS } from '../constants/strings';
import { useLanguage } from '../context/language_context';
import { getString } from '../i18n/strings';
import { useTheme } from '../context/theme_context';
import TextEditor from '../screens/TaskNo3/TextEditor';
import Task4 from '../screens/TaskNo4/Task4';
import Task3 from '../screens/TaskNo3/Task3';
import Counter from '../screens/TaskNo3/Counter';
import SampleForm from '../screens/TaskNo3/SampleForm';
import ApiListScreen from '../screens/TaskNo3/ApiListScreen';
import Notification from '../screens/TaskNo4/NotificationView';
import HelpScreen from '../screens/TaskNo4/help';
import Search from '../screens/TaskNo5/Search';
import Task5 from '../screens/TaskNo5/Task5';
import Profile from '../screens/TaskNo5/Profile';
import Task6 from '../screens/TaskNo6/Task6';
import RichText from '../screens/TaskNo6/RichText';
import PreviewScreen from '../screens/TaskNo6/PreviewScreen';
import FileUploaderScreen from '../screens/TaskNo6/FilePicker';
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
          name="Task4"
          component={Task4}
          options={{ title: "Task4" }}
        />

         <Stack.Screen
          name="Task5"
          component={Task5}
          options={{ title: "Task5" }}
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

           <Stack.Screen
          name="NotificationView"
          component={Notification}
          options={{ title: "Notification" }}
          />

           <Stack.Screen
          name="HelpScreen"
          component={HelpScreen}
          options={{ title: "Help" }}
          />

            <Stack.Screen
          name="Search"
          component={Search}
          options={{ title: "Search" }}
          />

            <Stack.Screen
          name="Profile"
          component={Profile}
          options={{ title: "Profile" }}
          />

          <Stack.Screen
          name = "Task6"
          component={Task6}
          options={{title: "Task6"}}
          />
          
          <Stack.Screen
          name = "RichText"
          component={RichText}
          options={{title: "RichText"}}
          />

           <Stack.Screen
          name = "PreviewScreen"
          component={PreviewScreen}
          options={{title: "PreviewScreen"}}
          />

           <Stack.Screen
          name = "FileUploaderScreen"
          component={FileUploaderScreen}
          options={{title: "FileUploaderScreen"}}
          />
    </Stack.Navigator>
    
    </NavigationContainer>
  )
}

export default AppNavigator
