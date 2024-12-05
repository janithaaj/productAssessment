import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type ComponentProps = {
  buttonText: string;
  onPress: () => void;
};

const PrimaryButton = ({ buttonText, onPress }: ComponentProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.buttonContainer]}>
      <Text style={styles.buttonText}>{buttonText}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  buttonContainer: {
    flex: 1,
    flexDirection: 'column',
    width: '100%',
    paddingVertical: 10,
    backgroundColor: '#333',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    maxHeight: 40,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
