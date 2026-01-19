import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Image,
  Linking,
  StatusBar,
  
} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import WhatsappIcon from '../../assets/images/whatsapp-black.png';
import RNSmtpMailer from 'react-native-smtp-mailer';
import { ScrollView } from 'react-native-gesture-handler';

export default function ContactScreen() {
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');

  const handleSubmit = async () => {

   
    await RNSmtpMailer.sendMail({
      mailhost: 'smtp.gmail.com',
      port: '465',
      ssl: true,
      username: 'janithaaj@gmail.com',
      password: 'fszwoekygsazegly',
      fromName: 'Some Name',
      replyTo: 'janithaaj@gmail.com',
      recipients: 'janithaaj@gmail.com,janithaaj@gmail.com',
      bcc: ['janithaaj@gmail.com', 'janithaaj@gmail.com'],
      subject: 'Contact us - Nibbana App',
      htmlBody: `<h1>Details</h1><p>Name: ${name}</p><p>Phone: ${phone}</p><p>Email: ${email}</p><p>Message: ${message}</p>`,
    })
      .then(success => {
        console.log(success)
        setEmail("")
        setMessage("");
        setName("");
        setPhone("");
      })
      .catch(err => {
        console.log(err)
        setEmail("")
        setMessage("");
        setName("");
        setPhone("");
      });
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.titleWrapper}>
        <Text style={styles.title}>Contact Us</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.formRow}>
          <Entypo name="user" size={24} color="black" style={styles.icon} />
          <TextInput
            placeholder="Name"
            value={name}
            onChangeText={text => setName(text)}
            style={styles.textIinput}
          />
        </View>
        <View style={styles.formRow}>
          <Entypo name="phone" size={24} color="black" style={styles.icon} />
          <TextInput
            placeholder="Phone"
            value={phone}
            onChangeText={text => setPhone(text)}
            style={styles.textIinput}
            keyboardType="phone-pad"
          />
        </View>
        <View style={styles.formRow}>
          <Entypo name="email" size={24} color="black" style={styles.icon} />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={text => setEmail(text)}
            style={styles.textIinput}
            keyboardType="email-address"
          />
        </View>
        <View style={styles.formRow}>
          <Entypo name="message" size={24} color="black" style={styles.icon} />
          <TextInput
            placeholder="Message"
            value={message}
            onChangeText={text => setMessage(text)}
            style={styles.textIinputArea}
            multiline={true}
            numberOfLines={8}
          />
        </View>

        <View style={styles.submitWrapper}>
          <Button
            title="Submit"
            style={styles.submitButton}
            onPress={handleSubmit}
            color={'rgba(34,36,40,1)'}
          />
        </View>

        <View style={styles.formRow}>
          <Image source={WhatsappIcon} style={styles.whatsappicon} />
          <Button
            title="Sri Lankan"
            style={styles.submitButton1}
            onPress={() => {
              Linking.openURL('whatsapp://send?text=hello&phone=+94740771333');
            }}
            color={'#075E54'}
          />
        </View>
        <View style={styles.formRow}>
          <Image source={WhatsappIcon} style={styles.whatsappicon} />
          <Button
            title="Non Sri Lankan"
            style={styles.submitButton1}
            onPress={() => {
              Linking.openURL('whatsapp://send?text=hello&phone=+94740771333');
            }}
            color={'#075E54'}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  titleWrapper: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  form: {
    paddingTop: 40,
    flex: 1,
    flexDirection: 'column',
    paddingHorizontal: 20,
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingBottom: 40,
  },
  icon: {
    marginRight: 20,
  },
  textIinput: {
    flex: 1,
    height: 46,
    borderBottomWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'white',
  },
  textIinputArea: {
    borderBottomWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'white',
    flex: 1,
    height: 100,
  },
  submitWrapper: {
    paddingVertical: 15,
    marginBottom:20
  },
  submitButton: {
    backgroundColor: 'rgba(34,36,40,1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: 120,
    height: 56,
  },
  submitButton1: {
    backgroundColor: 'rgba(34,36,40,1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    width: 120,
    marginLeft: 50,
  },
  whatsappicon: {
    marginRight: 10,
    width: 30,
    height: 30,
  },
});