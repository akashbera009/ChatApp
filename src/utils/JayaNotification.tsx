import messaging from '@react-native-firebase/messaging';
import { Platform, PermissionsAndroid } from 'react-native';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
// import mmkvStorage from './mmkvStorage';
// import { navigate } from './navigationService';
// import { screenNames } from './screenNames';

let initialOrderIdFromNotification: number | null = null;

/**
 * Request permissions for notifications
 * @returns {Promise<boolean>} whether permission was granted
 */
export const requestNotificationPermission = async (): Promise<boolean> => {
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

    return false;
};

/**
 * Register the device for remote messages (required for iOS)
 * @returns {Promise<void>}
 */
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

/**
 * Get the FCM token, request if not available
 * @returns {Promise<string|null>} FCM token
 */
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
 * Register a listener for FCM token refresh
 * @param {Function} callback function to call when token is refreshed
 * @returns {Function} unsubscribe function
 */
export const registerTokenRefreshListener = (
    callback: (token: string) => void,
): (() => void) => {
    return messaging().onTokenRefresh(callback);
};

const ensureAndroidChannel = async () => {
    if (Platform.OS === 'android') {
        await notifee.createChannel({
            id: 'default',
            name: 'General',
            importance: AndroidImportance.HIGH,
        });
    }
};

export const consumeInitialOrderIdFromNotification = (): number | null => {
    const value = initialOrderIdFromNotification;
    initialOrderIdFromNotification = null;
    return value;
};

const setInitialOrderFromData = (data?: { [key: string]: any }) => {
    if (!data) {
        return;
    }
    const moduleName = data.module || data.notification_type;
    if (
        moduleName !== 'NEW_ORDER_RECEIVED' &&
        moduleName !== 'ORDER_CANCELLED_BY_CUSTOMER'
    ) {
        return;
    }
    const orderId = data.restaurant_order_id ?? data.order_id;
    if (orderId) {
        initialOrderIdFromNotification = orderId;
    }
};

const handleNotificationNavigationFromData = (data?: {
    [key: string]: any;
}) => {
    if (!data) {
        return;
    }

    const moduleName = data.module;
    if (
        moduleName === 'NEW_ORDER_RECEIVED' ||
        moduleName === 'ORDER_CANCELLED_BY_CUSTOMER'
    ) {
        const orderId = data?.restaurant_order_id;
        // navigate(screenNames.OrderDetailsScreen, { orderId } as any);
    } else if (moduleName === 'RESTAURANT_REJECTED_BY_ADMIN') {
        // navigate(screenNames.ProfileRejected);
    } else if (moduleName === 'RESTAURANT_APPROVED_BY_ADMIN') {
        // navigate(screenNames.BottomTabNavigator);
    } else if (moduleName === 'RESTAURANT_UNDER_REVIEW') {
        // navigate(screenNames.ProfileInReview);
    }
};

/**
 * Set up listeners to log incoming FCM notifications/messages
 * (foreground + when opened from a notification)
 */
export const setupNotificationListeners = (): (() => void) => {
    const unsubscribeOnMessage = messaging().onMessage(async remoteMessage => {
        console.log('FCM message received in foreground:', remoteMessage);
        const notification = remoteMessage.notification;
        const data = remoteMessage.data || {};
        const title =
            notification?.title || (data.title as string) || 'Notification';
        const body =
            notification?.body ||
            (data.body as string) ||
            (data.message as string) ||
            '';

        await ensureAndroidChannel();
        await notifee.displayNotification({
            title,
            body,
            android: {
                channelId: 'default',
            },
            data,
        });
    });

    const unsubscribeOnNotificationOpened = messaging().onNotificationOpenedApp(
        remoteMessage => {
            console.log('Notification opened from background state:', remoteMessage);
            handleNotificationNavigationFromData(remoteMessage.data);
        },
    );

    // Check if the app was opened by a notification when it was closed
    messaging().getInitialNotification().then(remoteMessage => {
        if (remoteMessage) {
            console.log('Notification opened app from quit state:', remoteMessage);
            setInitialOrderFromData(remoteMessage.data);
        }
    })
        .catch(error => {
            console.error('Error in getInitialNotification:', error);
        });

    const unsubscribeNotifeeForeground = notifee.onForegroundEvent(event => {
        if (event.type === EventType.PRESS) {
            handleNotificationNavigationFromData(event.detail.notification?.data);
        }
    });

    notifee.getInitialNotification()
        .then(initialNotification => {
            if (initialNotification?.notification?.data) {
                setInitialOrderFromData(initialNotification.notification.data);
            }
        })
        .catch(error => {
            console.error('Error in notifee.getInitialNotification:', error);
        });

    return () => {
        unsubscribeOnMessage();
        unsubscribeOnNotificationOpened();
        unsubscribeNotifeeForeground();
    };
};

export const getDeviceId = async (): Promise<string> => {
    const DEVICE_ID_KEY = 'device_id';
    //   let deviceId = await mmkvStorage.getItem(DEVICE_ID_KEY);
    let deviceId = 'rd'
    if (!deviceId) {
        deviceId =
            Math.random().toString(36).substring(2, 15) +
            Math.random().toString(36).substring(2, 15);
        // await mmkvStorage.setItem(DEVICE_ID_KEY, deviceId);
    }
    return deviceId;
};