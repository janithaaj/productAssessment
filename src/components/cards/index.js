import * as React from 'react';
import { Card, Text } from 'react-native-paper';
import { StyleSheet } from 'react-native';
import Markdown from 'react-native-markdown-display';

const PrimaryCard = ({ name, image, imageUrl, content, onPress }) => {
  return <Card
  elevation={5}
  mode="elevated"
  onPress={onPress}
  style={{ padding: 0, marginBottom: 20 , marginHorizontal:20}}
>
  <Card.Cover
    source={imageUrl ? { uri: imageUrl } : image}
    style={styles.cardBodyImage}
  />
  <Card.Content style={styles.cardBody}>
    <Markdown style={styles.title}>{name}</Markdown>
    <Text style={styles.content} numberOfLines={2}
ellipsizeMode="tail">{content}</Text>
  </Card.Content>
</Card>
  
};

export default PrimaryCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eee',
    marginVertical: 15,
  },
  scrollView: {
    flex: 1,
    flexDirection: 'column',
  },
  cardBody: {
    flex: 1,
    flexDirection: 'column',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  cardBodyImage: {
    borderRadius: 0,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    flex: 1,
    width: '100%',
  },
  title: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
   
  },
  content: {
    color: 'black',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
