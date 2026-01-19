import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  Image,
  ScrollView,
  Button,
  TouchableOpacity,
} from 'react-native';
import Logo from '../../assets/images/publication.jpg';
// import { Pdf, PdfUtil } from 'react-native-pdf-light';
// import PDFView from 'react-native-view-pdf';
import {useTranslation} from 'react-i18next';

const PublicationsScreen = ({ navigation }) => {
  const {t} = useTranslation();
  const onPressPdf = () => {
    navigation.navigate('publicationView', {url: t('publicationsScreen.link')});
  };

 

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topHeader}>
        <Image source={Logo} style={styles.image} />
        <TouchableOpacity style={styles.button} onPress={onPressPdf}>
          <Text style={styles.pdfButtonTitle}>{t('publicationsScreen.button_title')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.text}>
          {t('publicationsScreen.content')}
        </Text>
      </View>
    </ScrollView>
  );
};

export default PublicationsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    paddingHorizontal: 20,
    backgroundColor:'rgba(34,36,40,1)'
  },
  topHeader: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  image: {
    width: 400,
    height: 200,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    paddingTop: 20,
  },
  content: {
    flexDirection: 'column',
  },
  text: {
    textAlign: 'justify',
    color: 'white',
  },
  button:{
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical:10,
    borderRadius: 10,
    marginTop: 40,
    marginBottom: 10,
    alignSelf: 'center',
  },
  pdfButtonTitle:{
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  }
});
