/**
 * @format
 */
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import messaging from '@react-native-firebase/messaging';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';

import { navigate } from './src/utils/navigationRef';

// firebase purpose 
messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('bakground received message ', remoteMessage);

    const title = remoteMessage?.data?.title;
    const body = remoteMessage?.data?.body;

    const channelId = await notifee.createChannel({
        id: 'default2',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
    });

    // Display a notification
    await notifee.displayNotification({
        title,
        body,
        android: {
            channelId,
            smallIcon: 'ic_launcher_foreground',
            importance: AndroidImportance.HIGH,
            pressAction: {
                id: 'default',
            },
        },
    });
    console.log("Notification shown in background");
});


// app kill/background state (notoifee)
notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction } = detail;
    if (type === EventType.ACTION_PRESS) {
        switch (pressAction.id) {
            case 'mark-read':
                await fetch(`http://192.168.29.41:3000/mark-read/`, {
                    method: 'GET',
                })
                await notifee.cancelNotification(notification.id)
                break;
            case 'reply':
                await notifee.cancelNotification(notification.id);
                console.log('chats should be naviagted ');
                navigate('Chats');
                break;
            default:
                break;
        }
    }
});
// app open state 
notifee.onForegroundEvent(async ({ type, detail }) => {
    try {
        if (type === EventType.ACTION_PRESS) {
            switch (detail.pressAction.id) {
                case 'cancel':
                    clearInterval(interval)
                    await notifee.stopForegroundService()
                    break; 
                case 'mark-read':
                    clearInterval(interval)
                    await fetch(`http://192.168.29.41:3000/mark-read/`, {
                        method: 'GET',
                    });
                    await notifee.stopForegroundService()
                    break;
                case 'reply':
                    navigate('Chats');
                    console.log('chats should be naviagted ');
                    break;

                default:
                    break;
            }
        }
    } catch (error) {
        console.log('error related to foregorund press event listner', error);
    }
})


// ongoing service simulation ( downloading notification )
let interval;
notifee.registerForegroundService((notification) => {
    return new Promise((resolve) => {

        let progress = 0;

        interval = setInterval(async () => {
            progress += 10;

            await notifee.displayNotification({
                id: notification.id,
                title: 'Downloading...',
                body: `${progress}% completed`,
                android: {
                    ...notification.android,
                    progress: {
                        max: 100,
                        current: progress,
                    },
                },
            });

            if (progress >= 100) {
                clearInterval(interval);
                await notifee.stopForegroundService();
                resolve();
            }
        }, 1500);
    });
});

AppRegistry.registerComponent(appName, () => App);
