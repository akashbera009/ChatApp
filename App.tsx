import messaging from '@react-native-firebase/messaging';
import { useEffect } from 'react';

import { RootNavigator } from './src/router/RootNavigator';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PortalProvider, PortalHost } from '@gorhom/portal';

import { getFCMToken, requestNotificationPermission, setupNotificationListeners } from './src/utils/notificationHandler';
import { Storage, StorageKeys } from './src/utils/storage';

import {
  GoogleSignin,
} from '@react-native-google-signin/google-signin';
import { StyleSheet } from 'react-native';

export default function App() {

  useEffect(() => {
    async function setupNotifications() {
      // 1️⃣ Request permission (important for iOS)
      const granted = await requestNotificationPermission()
      if (granted) {
        console.log('Permission granted');
      } else {
        console.log('Permission denied');
        return;
      }

      // 2️⃣ Get FCM token
      const token = await getFCMToken()
      console.log('FCM Token:', token);

      if (token) {
        try {
          await Storage.setItem(StorageKeys.FCM_TOKEN, token);
          console.log('saved fcm to storage');
        } catch (error) {
          console.error(error)
        }
      }
      // get APN Token for iOS 
      const apnsToken = await messaging().getAPNSToken();
      console.log('APNS Token:', apnsToken);
    }

    setupNotifications();

    const unsubscribe = setupNotificationListeners()

    return unsubscribe;
  }, []);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '427899124677-0ue4nc9bac6u2ercl4jcr5tpph28c397.apps.googleusercontent.com'
    });
  }, [])

  return (
    <GestureHandlerRootView style={styles.container}>
      <PortalProvider>
        <RootNavigator />
        <PortalHost name="safe" />
      </PortalProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});