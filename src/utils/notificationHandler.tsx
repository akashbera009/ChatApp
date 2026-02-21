import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform } from "react-native";
import notifee, { AndroidBadgeIconType, AndroidImportance, EventType } from '@notifee/react-native';
import { navigate } from './navigationRef';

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
        const data = remoteMessage.data || {};
        const title =
            notification?.title || (data.title as string) || 'Notification';
        const body =
            notification?.body ||
            (data.body as string) ||
            (data.message as string) ||
            '';

        const channelId = await ensureAndroidChannel();
        await notifee.displayNotification({
            title,
            body,
            android: {
                channelId,
                color: '#020202',
                smallIcon: 'ic_launcher_foreground',
                largeIcon: 'https://imgs.search.brave.com/u2tjOLnBiYESXy8qC1uF1k7phFV09UOW7uVXDTAyJE0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91eHdp/bmcuY29tL3dwLWNv/bnRlbnQvdGhlbWVz/L3V4d2luZy9kb3du/bG9hZC9icmFuZHMt/YW5kLXNvY2lhbC1t/ZWRpYS9nb29nbGUt/ZmlyZWJhc2UtaWNv/bi5zdmc',
                badgeIconType: AndroidBadgeIconType.SMALL,  // badge 
                importance: AndroidImportance.HIGH,// importance
                pressAction: {
                    id: 'default',
                },
                actions: [
                    {
                        title: 'mark as read',
                        pressAction: { id: 'mark-read' }
                    },
                    {
                        title: 'open chat',
                        pressAction: { id: 'chats' }
                    },
                    {
                        title: 'reply',
                        pressAction: { id: 'reply' },
                        // input : true
                        input: {
                            allowFreeFormInput: true,
                            choices: ['yes', 'no', 'maybe'],
                            editableChoices: true,
                            placeholder: 'Reply to Sarah...'
                        },

                    }
                ],
            },
        });

    });
    const unsubscribeOnNotificationOpened = messaging().onNotificationOpenedApp(
        remoteMessage => {
            console.log('Notification opened from background state:', remoteMessage);
            handleNotificationNavigationFromData(remoteMessage.data);
        },
    );

    //😇 Check if the app was opened by a notification when it was closed
    messaging().getInitialNotification().then(remoteMessage => {
        if (remoteMessage) {
            console.log('Notification opened app from quit state:', remoteMessage);
            // setInitialOrderFromData(remoteMessage.data);
        }
    })
        .catch(error => {
            console.error('Error in getInitialNotification:', error);
        });

    // ----------------- notifee -----------------
    // notifee's pwn foreground event listener for handling notification presses in foreground
    const unsubscribeNotifeeForeground = notifee.onForegroundEvent(event => {
        if (event.type === EventType.PRESS) {
            handleNotificationNavigationFromData(event.detail.notification?.data);
        } else if (event.type === EventType.DISMISSED) {
            console.log('User dismissed notification', event.detail.notification);
        }
    });
    // 😇[notifee] Check if the app was opened by a notification when it was closed
    notifee.getInitialNotification()
        .then(initialNotification => {
            if (initialNotification?.notification?.data) {
                // setInitialOrderFromData(initialNotification.notification.data);
                console.log('notifee Initial notification data:', initialNotification.notification.data);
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

const handleNotificationNavigationFromData = (data?: {
    [key: string]: any;
}) => {
    if (!data) {
        return;
    }

    const moduleName = data.module;
    if (
        moduleName === 'ALL_PRODUCTS_SCREEN' ||
        moduleName === 'PRODUCT_DETAILS_SCREEN'
    ) {
        const productId = data?.productId;
        // navigate(screenNames.OrderDetailsScreen, { orderId } as any);
    } else if (moduleName === 'ALL_PRODUCTS_SCREEN') {
        navigate('Product');
    } else if (moduleName === 'PRODUCT_DETAILS_SCREEN') {
        if (data.productId) {
            navigate('ProductDetails', { productId: data.productId });
        } else {
            console.log('No productId found in notification data');
        }
    } else {
        console.log('No navigation action defined for module:', moduleName, "going to home");
        navigate('Home');
    }
};
