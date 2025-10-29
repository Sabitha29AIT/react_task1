import { StyleSheet, Text, View,TouchableOpacity } from 'react-native'
import React from 'react'
import { STRING_KEYS } from '../constants/strings'
import { getString } from '../i18n/strings'
import { useLanguage } from '../context/language_context'
import { useTheme } from '../context/theme_context'
import { Ionicons } from '@expo/vector-icons';
const Title = ({title, icon, onPress}) => {
    const {theme} = useTheme();
    const {language} = useLanguage();

  return (
   <View style={styles.headerRow}>
           <Text style={[styles.text, { color: theme.colors.text }]}>
             {getString(title, language)}
           </Text>
   
           <TouchableOpacity onPress={onPress}>
               <Ionicons name={icon} size={26} color={theme.colors.text} />
           </TouchableOpacity>
         </View>
   
  )
}

export default Title

const styles = StyleSheet.create({
    headerRow: {
    flexDirection: 'row',       
    alignItems: 'center',       
    justifyContent: 'space-between', 
    marginBottom: 16,
  },

  text: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
})