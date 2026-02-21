import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from "react-native";

export const requestNotificationPermission = async (): Promise<Boolean> => {
    if (Platform.OS === 'ios') {
        const authStatus = await messaging().requestPermission();
        const enabled =
            authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
            authStatus === messaging.AuthorizationStatus.PROVISIONAL;

        return enabled;
    } else if (Platform.OS === 'android') {
        // For Android 13+ (API 33+), we need to request POST_NOTIFICATIONS permission
        if (parseInt(Platform.Version.toString(), 10) >= 33) {
            try {
                const granted = await PermissionsAndroid.request(
                    'android.permission.POST_NOTIFICATIONS',
                );
                return granted === PermissionsAndroid.RESULTS.GRANTED;
            } catch (error) {
                console.error(
                    'Error requesting notification permission on Android:',
                    error,
                );
                return false;
            }
        }

        // On older Android versions, permissions are granted automatically
        return true;
    }
    return false 
}

export const registerDeviceForRemoteMessages = async (): Promise<void> => {
  if (Platform.OS === 'ios') {
    try {
      await messaging().registerDeviceForRemoteMessages();
      console.log('Device registered for remote messages');
    } catch (error) {
      console.error('Error registering device for remote messages:', error);
    }
  }
};

export const getFCMToken = async (
  skipPermissionCheck: boolean = false,
): Promise<string | null> => {
  try {
    // Only request permission if explicitly requested
    if (!skipPermissionCheck) {
      const hasPermission = await requestNotificationPermission();
      if (!hasPermission) {
        console.log('Notification permission denied');
        return null;
      }
    }
    // For iOS, register the device for remote messages before getting token
    if (Platform.OS === 'ios') {
      await registerDeviceForRemoteMessages();
    }
    // Get new token
    const token = await messaging().getToken();
    return token;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    return null;
  }
};