import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Title from '../../components/Title'
import { useNavigation } from '@react-navigation/native'
import AppButton from '../../components/AppButton'
import { useTheme } from '../../context/theme_context'
const Counter = () => {
  const [val, setVal] = useState(0);
  const navigation = useNavigation();
  const {theme} = useTheme()
  const handleIncrement = () => setVal(val + 1);
  const handleDecrement = () => {
    if (val > 0) setVal(val - 1);
  };

  return (
     <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      
      <View style={styles.header}>
        <Title title="Counter" icon="arrow-back" onPress={() => navigation.navigate("Task3")} />
      </View>

      <View style={styles.content}>
        <Text style={[styles.text, {color:theme.colors.text}]}>Counter Value is {val}</Text>
        <View style={styles.buttonRow}>
        <AppButton icon="add" onPress={handleIncrement} />
        <View style={{ width: 80 }} />
          <AppButton icon="remove" onPress={handleDecrement} />
          
          
        </View>
      </View>
    </View>
  );
};

export default Counter;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 40,
  },
  header: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 22,
    marginBottom: 30,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
