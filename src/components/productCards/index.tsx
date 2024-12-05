import React from 'react';
import { View, StyleSheet } from 'react-native';
const ProductCard = () => {
  return <View style={styles.productCard}></View>;
};

const styles = StyleSheet.create({
  productCard: {
    width: '90%',
    height: 150,
    borderRadius: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    margin: 10,
    padding: 10,
  },
});

export default ProductCard;
