import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  FlatList,
  Image,
} from 'react-native';
import PrimaryCard from '../../components/cards/index';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import PropTypes from 'prop-types';

const API_KEY = 'AIzaSyBLFEYE8sOi5SC5Q-qQwAKCyJ1iN9euDUs';
const CHANNEL_IDS = {
  en: 'UCNTImXpZuWfgmB5n5ncIoNQ', // English channel
  fr: 'UCwTkvCz1d-3F1bXbqzfedVQ', // Sinhala channel (replace with actual ID)
};

export default function ContactScreen({ navigation }) {
  const { i18n } = useTranslation();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [channelDestails, setChannelDetails] = useState({
    image: '',
    subscribers: '',
    title: '',
    playListId: '',
  });
  const [channelId, setChannelId] = useState(
    CHANNEL_IDS[i18n.language] || CHANNEL_IDS.en,
  );

  useEffect(() => {
    // Update channelId when language changes
    setChannelId(CHANNEL_IDS[i18n.language] || CHANNEL_IDS.en);
  }, [i18n.language]);

  useEffect(() => {
    setLoading(true);
    const fetchChannel = async () => {
      const parameters = new URLSearchParams({
        part: 'snippet, contentDetails, statistics',
        id: channelId,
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
    if (channelId) {
      fetchChannel();
    }
  }, [channelId]);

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

ContactScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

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
