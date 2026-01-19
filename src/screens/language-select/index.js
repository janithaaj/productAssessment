import React from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';

export default function LanguageScreen() {
  return (
    <View style={styles.container}>
      <Text>LanguageScreen</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
