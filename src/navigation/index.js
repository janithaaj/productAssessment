import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import ProductScreen from '../screens/products/index';
import HomeScreen from '../screens/home/index';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import LoginScreen from '../screens/login/index';
// import SignUpScreen from '../screens/signup/index';

const Drawer = createDrawerNavigator();

function MyDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerTitle: '',
      }}
    >
      <Drawer.Screen
        name="BottomTabNavigator"
        component={MyTabs}
        options={{ drawerLabel: 'Home Screen' }}
      />
      <Drawer.Screen name="Profile" component={HomeScreen} />
    </Drawer.Navigator>
  );
}
const Tab = createBottomTabNavigator();

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={ProductScreen}
        options={{
          tabBarLabel: 'Cart',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="cart" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProductScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// const Stack = createNativeStackNavigator();

// function RootStack() {
//   return (
//     <Stack.Navigator>
//       <Stack.Screen name="signIn" component={LoginScreen} />
//       <Stack.Screen name="signUp" component={SignUpScreen} />
//     </Stack.Navigator>
//   );
// }

export default function RootRoute() {
  return (
    <NavigationContainer>
      <MyDrawer />
    </NavigationContainer>
  );
}
