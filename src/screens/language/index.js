import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Dropdown } from 'react-native-paper-dropdown';
import { Provider as PaperProvider } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
const OPTIONS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
];
const LanguageSelectScreen = ({ navigation }) => {
  const [showDropDown, setShowDropDown] = useState(false);
  const [selectedLanuage, setSelectedLanuage] = useState('en');
  const languages = [
    {
      label: 'English',
      value: 'en',
    },
    {
      label: 'Sinhala',
      value: 'fr',
    },
  ];
  const { t, i18n } = useTranslation();
  useEffect(() => {
    i18n.changeLanguage(selectedLanuage);
    // console.log(selectedLanuage, 'selectedLanuage');
    navigate();
  }, [selectedLanuage]);

  const navigate = () => {
    navigation.navigate('Video', { name: 'Jane' });
  };

  const [gender, setGender] = useState('male');
  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={styles.titleWrapper}>
          <Text style={styles.title}>Select your Language</Text>
        </View>

        <View style={styles.dropdown}>
          {/* <Dropdown
            label={'Language Select'}
            mode={'outlined'}
            visible={showDropDown}
            showDropDown={() => setShowDropDown(true)}
            onDismiss={() => setShowDropDown(false)}
            value={selectedLanuage}
            setValue={setSelectedLanuage}
            list={languages}
            style={{ width: '100%' }}
          /> */}
          <Dropdown
            label="Language"
            placeholder="Select Language "
            options={languages}
            value={selectedLanuage}
            onSelect={setSelectedLanuage}
          />
        </View>
      </View>
    </PaperProvider>
  );
};

export default LanguageSelectScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    backgroundColor: '#eee',
    paddingHorizontal: 20,
  },
  dropdown: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    paddingBottom: 80,
  },
  titleWrapper: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  title: {
    fontWeight: '800',
    fontSize: 18,
  },
});
