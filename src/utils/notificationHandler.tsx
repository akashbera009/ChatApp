import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from "react-native";
import notifee, { AndroidBadgeIconType, AndroidImportance, EventType } from '@notifee/react-native';
import { navigate } from './navigationRef';
import { displayNOtification } from './notificationDisplay';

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


/**
 * Set up listeners to log incoming FCM notifications/messages
 * (foreground + when opened from a notification)
 */
export const setupNotificationListeners = (): (() => void) => {
    // 3️⃣ Foreground listener
    const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
        console.log('FCM message received in foreground:', remoteMessage);
        const notification = remoteMessage?.notification;
        if (!notification) {
            console.log('Received DATA-ONLY notificaiton , not any notification-only object ');
        }
        const data = remoteMessage?.data || {};
        const title =
            notification?.title || (data?.title as string) || 'Notification';
        const body =
            notification?.body ||
            (data.body as string) ||
            (data.message as string) ||
            '';

        await ensureAndroidChannel();
        displayNOtification({ title, body, message: 'Foreground message:', data })
    });
    const unsubscribeOnNotificationOpened = messaging().onNotificationOpenedApp(
        remoteMessage => {
            console.log('Notification opened from background state:', remoteMessage);
            handleNotificationNavigationFromData(remoteMessage?.data);
        },
    );

    //😇 kill state , will navigate work if response payload has notification object ||  Check if the app was opened by a notification when it was killed state  
    messaging()
        .getInitialNotification()
        .then(remoteMessage => {
            if (remoteMessage) {
                console.log('Notification opened app from kill state: handeled by FCM messeginh ', remoteMessage);
                handleNotificationNavigationFromData(remoteMessage.data);
            }
        })
        .catch(error => {
            console.error('Error in getInitialNotification:', error);
        });

    // ----------------- notifee -----------------
    // notifee's pwn foreground event listener for handling notification presses in foreground 
    const unsubscribeNotifeeForeground = notifee.onForegroundEvent(event => {
        if (event.type === EventType.PRESS && event?.detail?.notification?.data?.module === 'PRODUCT_NAVIGATION') {
            console.log('App is opened ,  this will simply navigate to ', event?.detail?.notification?.data?.screen || 'ProductDetails', ' with product id ', event?.detail?.notification?.data?.productId);
            handleNotificationNavigationFromData(event.detail.notification?.data);
        } else if (event.type === EventType.PRESS && event?.detail?.notification?.data?.module === 'ALL_PRODUCTS_SCREEN') {
            console.log('App is opened ,  this will simply navigate to ', event?.detail?.notification?.data?.screen || 'ProductDetails', ' with product id ', event?.detail?.notification?.data?.productId);
            handleNotificationNavigationFromData(event.detail.notification?.data);
        } else if (event.type === EventType.DISMISSED) {
            console.log('User dismissed notification', event.detail.notification);
        }
    });
    // 😇[notifee] kill state data-only getInitialNotification() || Check if the app was opened by a notification when it was killed state 
    notifee
        .getInitialNotification()
        .then(initialNotification => {
            if (initialNotification?.notification?.data && initialNotification.notification.data.module === 'PRODUCT_NAVIGATION') {
                console.log('App is opend from Quit state , and handeled by notifee, # Initial data:', initialNotification?.notification?.data, ' and be navigate to  ', initialNotification?.notification?.data);
                handleNotificationNavigationFromData(initialNotification.notification.data);
            } else if (initialNotification?.notification?.data && initialNotification.notification.data.module === 'ALL_PRODUCTS_SCREEN') {
                console.log('App is opend from Quit state , and handeled by notifee and be navigate to  ', initialNotification?.notification?.data);
                handleNotificationNavigationFromData(initialNotification.notification.data);
            } else {
                console.log('notifee Initial notification:', initialNotification);
            }
        })
        .catch(error => {
            console.error('Error in notifee.getInitialNotification:', error);
        });

    return () => {
        unsubscribeOnMessage()
        unsubscribeOnNotificationOpened();
        unsubscribeNotifeeForeground()
    }
}




/// helper functions 

const ensureAndroidChannel = async (): Promise<string> => {
    if (Platform.OS === 'android') {
        let channelId = ''
        channelId = await notifee.createChannel({
            id: 'default',
            name: 'General',
            importance: AndroidImportance.HIGH,
        });
        return channelId;
    }
    return ''
};

export const handleNotificationNavigationFromData = (data?: {
    [key: string]: any;
}) => {
    if (!data) {
        return;
    }

    const moduleName = data?.module;

    if (moduleName === 'PRODUCT_NAVIGATION') {
        const productId = data?.productId;
        navigate(data?.screen || 'ProductDetails', { productId });
    } else if (moduleName === 'ALL_PRODUCTS_SCREEN') {
        navigate('ProductPage');
    } else {
        console.log('No navigation action defined for module:', moduleName, "going to home");
        navigate('Home');
    }
};
