import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { View, Image, Text, TouchableOpacity, Platform } from 'react-native';
import HomeScreen from '../screens/home/index';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import { useTranslation } from 'react-i18next';
import { SCREEN_NAME } from '../utils/enums';
import VideoPlayScreen from '../screens/videos/video-play';
import VideoScreen from '../screens/videos/index';
import AudioScreen from '../screens/audio/index';
import ContactScreen from '../screens/contact-us/index';
import MahaRahathScreen from '../screens/maha-rahath/index';
import PublicationsScreen from '../screens/publications/index';
import CustomDrawer from '../components/custom-drawer/index';
import Logo from '../assets/images/logo.png';
import PublicationsViewScreen from '../screens/publications/pdfView';
import AboutUsScreen from '../screens/about-us/index';
import LanguageSelectScreen from '../screens/language';


function LogoTitle({ style, navigation }) {
  const menuHandle = () => {
    navigation.openDrawer();
  };
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          justifyContent: 'flex-start',
          alignItems: 'center',
        },
        style,
      ]}
    >
      <View style={{ width: 100, paddingLeft: 20 }}>
        <TouchableOpacity
          style={{}}
          onPress={() => menuHandle()}
          hitSlop={{ top: 30, left: 30, right: 30, bottom: 30 }}
        >
          <MaterialCommunityIcons name="menu" size={35} color={'white'} />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Image style={{ width: 40, height: 40 }} source={Logo} />
        <Text style={{ color: 'white', paddingLeft: 15, fontWeight: '800' }}>
          Nibbāna
        </Text>
      </View>
      <View style={{ width: 100, paddingLeft: 20 }}></View>
    </View>
  );
}
const Drawer = createDrawerNavigator();

function MyDrawer() {
  const { t, i18n } = useTranslation();
  return (
    <Drawer.Navigator
      // initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: 'rgba(34,36,40,1)',
          height: 80,
        },
        drawerStatusBarAnimation: 'slide',
        overlayColor: 'rgba(255,255,255,0.6)',
        headerTintColor: '#fff',
        drawerLabelStyle: {
          color: 'white',
        },
        header: ({ navigation, route, options }) => {
          console.log('options', route);
          return (
            <LogoTitle style={options.headerStyle} navigation={navigation} />
          );
        },
      }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      <Drawer.Screen
        name="drawer"
        component={TabNavigator}
        options={{
          drawerLabel: 'Home',
        }}
      />

      <Drawer.Screen
        name="maharahath"
        component={StackOneScreen}
        options={{ drawerLabel: t('aboutus'), headerShown: false }}
      />
      <Drawer.Screen
        name="publication"
        component={StackTwoScreen}
        options={{ drawerLabel: t('publiction'), headerShown: false }}
      />
      <Drawer.Screen
        name="language"
        component={LanguageStackScreen}
        options={{ drawerLabel: t('language'), headerShown: false }}
      />
      <Drawer.Screen
        name="aboutus"
        component={AboutUsStackScreen}
        options={{ drawerLabel: t('about_us'), headerShown: false }}
      />
    </Drawer.Navigator>
  );
}

const Stackone = createNativeStackNavigator();

const LanguageStack = createNativeStackNavigator();
const AboutUsStack = createNativeStackNavigator();

function LanguageStackScreen() {
  const { t } = useTranslation();
  return (
    <LanguageStack.Navigator  screenOptions={{
    
      headerShown: true,
      headerTitleAlign: 'center',
      headerStyle: {
        height: 120,
        backgroundColor: 'rgba(34,36,40,1)',
        
     
      },
      headerBackButtonMenuEnabled: true,
      headerTintColor: 'white',
      headerTitleStyle: {
        color: 'white',
        fontWeight: 'bold',
        fontSize:14
      },
     
    }}>
      <LanguageStack.Screen
        name="LanguageSelect"
        component={LanguageSelectScreen}
        options={{ title: t('language'), headerShown: true }}
      />
    </LanguageStack.Navigator>
  );
}

function AboutUsStackScreen() {
  const { t } = useTranslation();
  return (
    <AboutUsStack.Navigator 
    screenOptions={{
      headerShown: true,
      headerTitleAlign: 'center',
      headerStyle: {
        height: 120,
        backgroundColor: 'rgba(34,36,40,1)',
      },
      headerBackButtonMenuEnabled: true,
      headerTintColor: 'white',
      headerTitleStyle: {
        color: 'white',
        fontWeight: 'bold',
        fontSize:14
      },
      headerTitle:""
    }}>
      <AboutUsStack.Screen
        name="AboutUs"
        component={AboutUsScreen}
        options={{ title: t('about_us'), headerShown: true }}
      />
    </AboutUsStack.Navigator>
  );
}

function StackOneScreen() {
  const { t, i18n } = useTranslation();
  return (
    <Stackone.Navigator screenOptions={{
    
      headerShown: true,
      headerTitleAlign: 'center',
      headerStyle: {
        height: 120,
        backgroundColor: 'rgba(34,36,40,1)',
        
     
      },
      headerBackButtonMenuEnabled: true,
      headerTintColor: 'white',
      headerTitleStyle: {
        color: 'white',
        fontWeight: 'bold',
        fontSize:14
      },
     
    }}>
      <Stackone.Screen
        name="maharahath"
        component={MahaRahathScreen}
        options={{ title: t('home'), headerShown: true }}
      />
    </Stackone.Navigator>
  );
}

const StackTwo = createNativeStackNavigator();

function StackTwoScreen({ navigation }) {
  const { t, i18n } = useTranslation();
  return (
    <StackTwo.Navigator
      screenOptions={{
    
        headerShown: true,
        headerTitleAlign: 'center',
        headerStyle: {
          height: 120,
          backgroundColor: 'rgba(34,36,40,1)',
          
       
        },
        headerBackButtonMenuEnabled: true,
        headerTintColor: 'white',
        headerTitleStyle: {
          color: 'white',
          fontWeight: 'bold',
          fontSize:14
        },
       
      }}
    >
      <StackTwo.Screen
        name="publication"
        component={PublicationsScreen}
        options={{
          title: t('publicationsScreen.headerTitle'),
          
          
         
          
        }}
      />
      <StackTwo.Screen
        name="publicationView"
        component={PublicationsViewScreen}
        options={{ title: t('publicationsScreen.headerViewTitle'), headerShown: true }}
      />
    </StackTwo.Navigator>
  );
}

const Tab = createBottomTabNavigator();

function TabNavigator() {
  const { t } = useTranslation();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === SCREEN_NAME.HOME) {
            iconName = focused ? 'home' : 'home';
          } else if (route.name === SCREEN_NAME.VIDEO) {
            iconName = focused ? 'video' : 'video';
          } else if (route.name === SCREEN_NAME.AUDIO) {
            iconName = focused ? 'multitrack-audio' : 'multitrack-audio';

            return <MaterialIcons name={iconName} size={20} color={color} />;
          } else if (route.name === SCREEN_NAME.CONTACT) {
            iconName = focused ? 'contacts-outline' : 'contacts-outline';
            return (
              <MaterialCommunityIcons name={iconName} size={20} color={color} />
            );
          }

          // You can return any component that you like here!
          return <Octicons name={iconName} size={20} color={color} />;
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'gray',
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: { fontSize: 12 },
        headerShown: false,
        tabBarStyle: {
          backgroundColor: 'rgba(34,36,40,1)',
          paddingHorizontal: 0,
          height: Platform.OS === 'android' ? 65 : 85,
          paddingVertical: 15,
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: t('homepage.home'),
        }}
      />
      <Tab.Screen
        name="Video"
        component={VideoRoot}
        options={{ tabBarLabel: t('homepage.video'),  }}
      />
      <Tab.Screen
        name="Audio"
        component={AudioScreen}
        options={{ tabBarLabel: t('homepage.audio') }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{ tabBarLabel: t('homepage.contact') }}
      />
    </Tab.Navigator>
  );
}

const VideoStack = createNativeStackNavigator();

function VideoRoot() {
  return (
    <VideoStack.Navigator>
      <VideoStack.Screen
        name="Video"
        component={VideoScreen}
        options={{ headerShown: false }}
      />
      <VideoStack.Screen name="VideoPlay" component={VideoPlayScreen}  />
    </VideoStack.Navigator>
  );
}

const PublicationStack = createNativeStackNavigator();

function PublicationRoot() {
  return (
    <PublicationStack.Navigator>
      <PublicationStack.Screen
        name="publication"
        component={PublicationsScreen}
      />
      <PublicationStack.Screen
        name="publicationView"
        component={PublicationsViewScreen}
      />
    </PublicationStack.Navigator>
  );
}

export default function RootRoute() {
  return (
    <NavigationContainer>
      <MyDrawer />
    </NavigationContainer>
  );
}
