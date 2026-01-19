import React from 'react'
import { View , StyleSheet, Text} from 'react-native'





const AboutUsScreen = () => {

    return (<View style={styles.container}>
        <Text>About Us</Text>


        <Text>This mobile application which is named as 'Nibbana' along with website named 'The Path to Nibbana' and the
Facebook pages named 'The Path to Nibbãna' (Sinhala only), 'The Buddha's Teaching on Nibbana' (English only) and ed® &03 - Sammā Ditthi' (Sinhala only) and the YouTube Channels named
'สุธิฐธิเ
อ8จะอิ
เอกหรออภัตย์" (Sinhala sermons only) & 'Maha Arahant
Mahanuwara Wajirabuddhi Thero' (English translated sermons only) are all designed and maintained by a group of lay individuals who seek the pure Dhamma as proclaimed by The Gautama Buddha. Our wholesome intention is to unearth the noble pristine Dhamma which rests covered by traditional and cultural influences due to time.
This mobile application is created to help those who are in search of the recorded sermons and the pristine dhamma talks given by the Maha Arahant Mahanuwara Wajirabuddhi Thero who is currently living in the island nation of Sri Lanka. A small group of his lay supporters and followers took the initiative and stepped forward on this meritorious deed, with the Maha Arahant's guidance and permission in order to design and produce this mobile application hoping that it will reach out to such individuals around the world in a more interactive and efficient manner. This mobile application will update and notify all required and relevant information of the Maha Arahant and his latest dhamma talks to his followers.</Text>

    </View>)
}



export default AboutUsScreen;


const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:16,
        backgroundColor:'#fff',
        alignItems:'center',
        justifyContent:'flex-start',
        paddingTop:100,
        paddingBottom:100,
        paddingHorizontal:16,
    }

})