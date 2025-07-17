import * as React from 'react';
import { Card } from 'react-native-paper';
import { StyleSheet, View, Pressable, ImageBackground } from 'react-native';
import Markdown from 'react-native-markdown-display';
import PropTypes from 'prop-types';

const PrimaryCard = ({ name, image, imageUrl, onPress }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        { opacity: pressed ? 0.92 : 1 },
        styles.pressable,
      ]}
    >
      <Card elevation={6} mode="elevated" style={styles.card}>
        <View style={styles.imageWrapper}>
          <ImageBackground
            source={imageUrl ? { uri: imageUrl } : image}
            style={styles.cardBodyImage}
            imageStyle={styles.cardBodyImage}
          >
            <View style={styles.imageOverlay} />
          </ImageBackground>
        </View>
        <Card.Content style={styles.cardBody}>
          <Markdown style={styles.title}>{name}</Markdown>
        </Card.Content>
      </Card>
    </Pressable>
  );
};
PrimaryCard.propTypes = {
  name: PropTypes.string.isRequired,
  image: PropTypes.any,
  imageUrl: PropTypes.string,
  onPress: PropTypes.func,
};

export default PrimaryCard;

const styles = StyleSheet.create({
  pressable: {
    marginBottom: 24,
    marginHorizontal: 16,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },
  imageWrapper: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#eee',
  },
  cardBodyImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.08)',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  cardBody: {
    backgroundColor: '#faf7f5',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  title: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Regular',
    marginBottom: 6,
  },
  divider: {
    height: 2,
    width: 32,
    backgroundColor: '#e0b4a7',
    borderRadius: 1,
    marginBottom: 8,
  },
  content: {
    color: '#444',
    fontSize: 14,
    fontWeight: '400',
    fontFamily: 'Poppins-Regular',
  },
});
