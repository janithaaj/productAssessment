import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
  FlatList,
  Image,
} from 'react-native';
import PrimaryCard from '../../components/cards/index';
import { useFocusEffect } from '@react-navigation/native';
import axios from 'axios';

const API_KEY = 'AIzaSyBLFEYE8sOi5SC5Q-qQwAKCyJ1iN9euDUs';
const CHANNEL_ID = 'UCwTkvCz1d-3F1bXbqzfedVQ';

export default function ContactScreen({ navigation }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [channelDestails, setChannelDetails] = useState({
    image: '',
    subscribers: '',
    title: '',
    playListId: '',
  });

  useFocusEffect(
    React.useCallback(() => {
      const fetchChannel = async () => {
        const parameters = new URLSearchParams({
          part: 'snippet, contentDetails, statistics',
          id: CHANNEL_ID,
          key: API_KEY,
        });
        try {
          const response = await axios.get(
            `https://youtube.googleapis.com/youtube/v3/channels?${parameters.toString()}`,
          );
          const channel = response.data.items[0];

          setChannelDetails({
            image: channel.snippet.thumbnails.high.url,
            title: channel.snippet.title,
            subscribers: channel.statistics.subscriberCount,
            playListId: channel.contentDetails.relatedPlaylists.uploads,
          });

          fetchVideos(channel.contentDetails.relatedPlaylists.uploads);
          setLoading(false);
        } catch (error) {
          console.error('Error fetching videos:', error);
          setLoading(false);
        }
      };
      const fetchVideos = async playListId => {
        const parameters = new URLSearchParams({
          part: 'snippet',
          playlistId: playListId,
          maxResults: '50',
          order: 'date',
          key: API_KEY,
        });
        try {
          const response = await axios.get(
            `https://youtube.googleapis.com/youtube/v3/playlistItems?${parameters.toString()}`,
          );
          setVideos(response.data.items);
          setLoading(false);
        } catch (error) {
          console.error('Error fetching videos:', error);
          setLoading(false);
        }
      };

      fetchChannel(); // Call fetchVideos inside the useCallback hook
    }, []), // Ensure useEffect runs only once
  );

  const playVideo = (videoId, description) => {
    navigation.navigate('VideoPlay', {
      videoId: videoId,
      description: description,
    });
  };

  const renderVideoItem = ({ item }) => (
   
    <PrimaryCard
      key={item.playlistId}
      name={item.snippet.title}
      onPress={() =>
        playVideo(item.snippet.resourceId.videoId, item.snippet.description)
      }
      imageUrl={item.snippet.thumbnails.high.url}
    />
  );

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    // <SafeAreaProvider>
    <View style={styles.container}>
      <View style={styles.scrollView}>
        <View style={styles.videoList}>
          <FlatList
            data={videos}
            renderItem={renderVideoItem}
            keyExtractor={item => item.id.videoId}
            ListHeaderComponent={() => {
              return (
                <View style={styles.card}>
                  <View style={styles.imageWrapper}>
                    <Image
                      source={{
                        uri: channelDestails.image,
                      }}
                      style={{ width: 50, height: 50, borderRadius: 50 }}
                    />
                  </View>
                  <View style={styles.contentWrapper}>
                    <Text style={styles.title}>{channelDestails.title}</Text>
                    <Text style={styles.subscribers}>
                      {channelDestails.subscribers} Subscribers
                    </Text>
                  </View>
                </View>
              );
            }}
          />
        </View>
      </View>
    </View>
    // </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
  scrollView: {
    flex: 1,
    flexDirection: 'column',
  },
  card: {
    marginVertical: 40,
    flexDirection: 'row',
    backgroundColor: '#722017',
    height: 80,
    borderRadius: 8,
    marginHorizontal: 20,
  },
  imageWrapper: {
    flex: 0.3,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 50,
    height: 50,
  },
  contentWrapper: {
    flex: 0.7,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 14,
    color: 'white',
    fontWeight: '800',
  },
  subscribers: {
    fontSize: 12,
    color: 'white',
    paddingTop: 5,
    fontWeight: '500',
  },
  videoList: {
    // paddingHorizontal: 20,
  },
});
