import React from 'react';
import { View, Text } from 'react-native';
const ProductScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#eee',
      }}
    >
      <Text style={{ color: '#ffff' }}>Product Screen</Text>
    </View>
  );
};

export default ProductScreen;
