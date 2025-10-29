import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/context/theme_context';
import { LanguageProvider } from './src/context/language_context';
export default function App() {
  return<ThemeProvider>
    <LanguageProvider>
      <AppNavigator />
    </LanguageProvider>
    </ThemeProvider>
}
