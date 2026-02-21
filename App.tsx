import messaging from '@react-native-firebase/messaging';
import { useEffect } from 'react';
import { displayNOtification } from './src/utils/notificationHandler';

import notifee, { EventType } from '@notifee/react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native';
import HomePage  from './src/components/HomePage';
import ProductPage from './src/components/products/ProductPage';
import GoogleLoginButton from './src/components/Auth';
import Chats from './src/components/chats/Chats';
import { navigationRef } from './src/utils/navigationRef';
import { RootStackParamList } from './src/utils/types';
import ProductDetails from './src/components/products/DetailsPage';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function App() {

  useEffect(() => {
    async function setupNotifications() {
      // 1️⃣ Request permission (important for iOS)
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
        
      if (enabled) {
        console.log('Permission granted');
      }

      // 2️⃣ Get FCM token
      const token = await messaging().getToken();
      console.log('FCM Token:', token);
      try {
        await AsyncStorage.setItem('FCM_TOKEN' , token)
        console.log('saved fcm to storage');
      } catch (error) {
          console.warn(error)
      }

      const apnsToken = await messaging().getAPNSToken();
      console.log('APNS Token:', apnsToken);
    }

    setupNotifications();

    // 3️⃣ Foreground listener
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('Foreground message:', remoteMessage);

      const title = remoteMessage?.data?.title as string;
      const body = remoteMessage?.data?.body as string
      displayNOtification({
        title,
        body,
        message: 'Foreground message:'
      })
    });

    // 4️⃣ When notification opens app from background
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('Opened from background:', remoteMessage);
    });

    // 5️⃣ When app opened from quit state
    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log('Opened from quit state:', remoteMessage);
        }
      });

    return unsubscribe;
  }, []);


  // notifee events  for foreground 
  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          console.log('User pressed notification', detail.notification);
          break;
      }
    });

    return unsubscribe
  }, []);



const Stack = createNativeStackNavigator<RootStackParamList>();

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator  screenOptions={{headerShown : false}}>
        <Stack.Screen name="Home" component={HomePage} />
        <Stack.Screen name="Product" component={ProductPage} />
        <Stack.Screen name="ProductDetails" component={ProductDetails} />
        <Stack.Screen name="Login" component={GoogleLoginButton} />
        <Stack.Screen name="Chats" component={Chats} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
