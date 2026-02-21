import messaging from '@react-native-firebase/messaging';
import { useEffect } from 'react';
import { displayNOtification } from './src/utils/notificationDisplay';

import notifee, { EventType } from '@notifee/react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { RootStackParamList } from './src/utils/types';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFCMToken, requestNotificationPermission } from './src/utils/notificationHandler';
import { RootNavigator } from './src/router/RootNavigator';
export default function App() {

  useEffect(() => {
    async function setupNotifications() {
      // 1️⃣ Request permission (important for iOS)
      const permissionEnabled = await requestNotificationPermission()
      if (permissionEnabled) {
        console.log('Permission granted');
      }

      // 2️⃣ Get FCM token
      const token = await getFCMToken()
      console.log('FCM Token:', token);

      if (token) {
        try {
          await AsyncStorage.setItem('FCM_TOKEN', token)
          console.log('saved fcm to storage');
        } catch (error) {
          console.error(error)
        }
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


  return (
    <RootNavigator />
  );
}
