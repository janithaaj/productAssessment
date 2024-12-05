import React from 'react';
import { View, Text } from 'react-native';
const HomeScreen = () => {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#eee',
      }}
    >
      <Text style={{ color: '#ffff' }}>Home Screen</Text>
    </View>
  );
};

export default HomeScreen;
