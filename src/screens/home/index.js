import React, { useEffect } from 'react';
import { StyleSheet, View, ScrollView, StatusBar, Linking } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import PrimaryCard from '../../components/cards/index';
import FacebookBackImage_01 from '../../assets/images/facebook_image_1.jpg';
import FacebookBackImage_02 from '../../assets/images/facebook_image_2.jpg';
import FacebookBackImage_03 from '../../assets/images/facebook_image_3.jpg';
import FacebookBackImage_04 from '../../assets/images/facebook_image_4.jpg';
import { useTranslation } from 'react-i18next';
// import i18n from '../../../i18n';

// import { I18n } from 'i18n-js';

export default function HomeScreen(props) {
  useEffect(() => {}, []);
  const onPress = url => {
    Linking.openURL(url);
  };
  const { t, i18n } = useTranslation();
  return (
    <SafeAreaProvider>
      <ScrollView style={styles.scrollView}>
        <View style={styles.container}>
          <StatusBar style="light" />
          <PrimaryCard
            name={t('homepage.cards.first_card')}
            content={t('homepage.cards.first_card_text')}
            image={FacebookBackImage_01}
            onPress={() =>
              onPress('https://www.mahanuwara-wajirabuddhi-thero.org/en')
            }
          />
          <PrimaryCard
            name={t('homepage.cards.second_card')}
            content={t('homepage.cards.second_card_text')}
            image={FacebookBackImage_02}
            onPress={() =>
              onPress(
                'https://www.facebook.com/ArahantMahanuwaraWajirabuddhiThero',
              )
            }
          />
          <PrimaryCard
            name={t('homepage.cards.third_card')}
            content={t('homepage.cards.third_card_text')}
            image={FacebookBackImage_03}
            onPress={() =>
              onPress(
                'https://www.facebook.com/groups/ThePathToNibbanaGreatBuddhistMasters',
              )
            }
          />
          <PrimaryCard
            name={t('homepage.cards.fifth_card')}
            content={t('homepage.cards.fifth_card_text')}
            image={FacebookBackImage_04}
            onPress={() =>
              onPress('https://www.facebook.com/groups/186637356043948')
            }
          />
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    // paddingHorizontal: 20,
    paddingVertical: 20,
  },
  scrollView: {
    flex: 1,
    flexDirection: 'column',
  },
});
