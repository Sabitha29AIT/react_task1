// components/Card.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '../context/theme_context';

const Card = ({ children, style }) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.cardStyle, { backgroundColor: theme.colors.card }, style]}>
      {children}
    </View>
  );
};

export default Card;

const styles = StyleSheet.create({
  cardStyle: {
    borderRadius: 16,
    padding: 40,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
});
