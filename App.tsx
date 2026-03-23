import messaging from '@react-native-firebase/messaging';
import React, { useEffect } from 'react';

import { RootNavigator } from './src/router/RootNavigator';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PortalProvider, PortalHost } from '@gorhom/portal';

// utils 
import { getFCMToken, requestNotificationPermission, setupNotificationListeners } from './src/utils/notificationHandler';
import { Storage, StorageKeys } from './src/utils/storage';
import { initializeAnalytics, setupScreenTracking } from './src/utils/analytics';

import {
  GoogleSignin,
} from '@react-native-google-signin/google-signin';
import { StyleSheet } from 'react-native';
import { navigationRef } from './src/utils/navigationRef';
import { Provider } from 'react-redux';
import store from './src/store';
// import { Provider } from 'react-redux';
// import store from './src/store/index';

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

  // analytics
  initializeAnalytics()

  React.useEffect(() => {
    if (navigationRef.current) {
      setupScreenTracking(navigationRef.current);
    }
  }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <Provider store={store}>
        <PortalProvider>
          <RootNavigator />
          <PortalHost name="safe" />
        </PortalProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});