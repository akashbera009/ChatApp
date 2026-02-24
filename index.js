/**
 * @format
 */
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
// import messaging from '@react-native-firebase/messaging';
// import notifee, { AndroidBadgeIconType, AndroidImportance, AndroidStyle, EventType } from '@notifee/react-native';

// import { navigate } from './src/utils/navigationRef';
// import serverLink from './src/utils/common'
// import { getOrCreateUser } from './src/utils/user';
// import { handleNotificationNavigationFromData } from './src/utils/notificationHandler';

// // // firebase purpose 
// // messaging().setBackgroundMessageHandler(async remoteMessage => {
// //     console.log('bakground received message ', remoteMessage);

// //     const title = remoteMessage?.data?.title;
// //     const body = remoteMessage?.data?.body;

// //     const channelId = await notifee.createChannel({
// //         id: 'default2',
// //         name: 'Default Channel',
// //         importance: AndroidImportance.HIGH,
// //     });

// //     // Display a notification
// //     await notifee.displayNotification({
// //         title,
// //         body,
// //         data: remoteMessage?.data,
// //         android: {
// //             channelId,
// //             sound: 'hollow',
// //             autoCancel: true,
// //             color: '#af724c',
// //             smallIcon: 'ic_launcher_foreground',
// //             largeIcon: 'https://imgs.search.brave.com/u2tjOLnBiYESXy8qC1uF1k7phFV09UOW7uVXDTAyJE0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91eHdp/bmcuY29tL3dwLWNv/bnRlbnQvdGhlbWVz/L3V4d2luZy9kb3du/bG9hZC9icmFuZHMt/YW5kLXNvY2lhbC1t/ZWRpYS9nb29nbGUt/ZmlyZWJhc2UtaWNv/bi5zdmc',
// //             badgeIconType: AndroidBadgeIconType.SMALL,  // badge 
// //             importance: AndroidImportance.HIGH,// importance
// //             style: {
// //                 type: AndroidStyle.BIGPICTURE,
// //                 picture: 'https://imgs.search.brave.com/sIT_rkJ_HDXYstSOy2NQ99Wa_Y1LOuuaouxUEoAuBLA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ibG9n/Z2VyLmdvb2dsZXVz/ZXJjb250ZW50LmNv/bS9pbWcvYi9SMjl2/WjJ4bC9BVnZYc0Vn/VDlld3p4Yi1tSEpu/STNsQWVGVjVzclgz/NTIwZlVqeFBVZ0FB/VXlZUWZSekNfcTY2/Ukk0TWpfbjBRSkdL/RVlhRFBRZldjbnFy/cjdxQmp0S1FERDFk/d2doUE9OcXdqdGQ4/WGhCczlCdWN5dGpB/ckI5b3hYcWhueG1V/TFNURXRwMEdaZ0hY/bzh3RzFaYXcvczY0/MC1ydy9hbGwtYWJv/dXQtZG9ncy5qcGc'
// //             },
// //             pressAction: {
// //                 id: 'default',
// //             },
// //             actions: [
// //                 {
// //                     title: 'mark as read',
// //                     pressAction: { id: 'mark-read' }
// //                 },
// //                 {
// //                     title: 'open chat',
// //                     pressAction: { id: 'chats' }
// //                 },
// //                 {
// //                     title: 'reply',
// //                     pressAction: { id: 'reply' },
// //                     // input : true
// //                     input: {
// //                         allowFreeFormInput: true,
// //                         choices: ['yes', 'no', 'maybe'],
// //                         editableChoices: true,
// //                         placeholder: 'Reply to Sarah...'
// //                     },

// //                 }
// //             ],
// //         },
// //         ios: {
// //             attachments: [
// //                 {
// //                     // iOS resource
// //                     url: './src/assets/images/dog.webp',
// //                     thumbnailHidden: true,
// //                 },
// //                 {
// //                     // Local file path.
// //                     url: './src/assets/images/dog_video.mp4',
// //                     thumbnailTime: 3, // optional
// //                 },
// //             ]
// //         }
// //     });
// //     console.log("Notification shown in background");
// // });


// // const networkUrl = 'http://192.168.29.142:3000'


// // // notifee's EVENTS 
// // // app kill/background state (notoifee)
// // notifee.onBackgroundEvent(async ({ type, detail }) => {
// //     const { notification, pressAction } = detail;
// //     if (type === EventType.ACTION_PRESS) {
// //         switch (pressAction.id) {
// //             case 'mark-read':
// //                 await fetch(`${serverLink}/mark-read/`, {
// //                     method: 'GET',
// //                 })
// //                 await notifee.cancelNotification(notification.id)
// //                 break;
// //             case 'chats':
// //                 await notifee.cancelNotification(notification.id);
// //                 console.log('chats should be naviagted ');
// //                 navigate('Chats');
// //                 break;
// //             case 'reply': {
// //                 try {
// //                     console.log('Foreground reply:', detail.input);

// //                     const user = await getOrCreateUser();

// //                     await fetch(`${networkUrl}/message`, {
// //                         method: 'POST',
// //                         headers: {
// //                             'Content-Type': 'application/json',
// //                         },
// //                         body: JSON.stringify({
// //                             text: detail.input,
// //                             senderId: user.userId,
// //                             senderName: user.userName ?? '',
// //                         }),
// //                     });

// //                     console.log("Message sent successfully");

// //                 } catch (error) {
// //                     console.log("Reply failed:", error);
// //                 } finally {
// //                     // VERY IMPORTANT — always clear notification spinner
// //                     try {
// //                         if (detail.notification?.id) {
// //                             console.log(detail.notification?.id)
// //                             await notifee.cancelNotification(detail.notification.id);
// //                             console.log(detail.notification?.id, "cleanded")
// //                         }
// //                     } catch (e) {
// //                         console.log("Failed to cancel notification:", e);
// //                     }
// //                 }

// //                 break;
// //             }

// //             default:
// //                 break;
// //         }
// //     } else if (type === EventType.PRESS) {
// //         console.log('event press , background listener : passing=>  ', detail.notification?.data);
// //         handleNotificationNavigationFromData(detail.notification?.data)
// //     }
// // });
// // // app open state 
// // notifee.onForegroundEvent(async ({ type, detail }) => {
// //     console.log('app open forreground state ', detail, type);

// //     try {
// //         if (type === EventType.ACTION_PRESS) {
// //             switch (detail.pressAction.id) {
// //                 case 'cancel':
// //                     clearInterval(interval)
// //                     await notifee.stopForegroundService()
// //                     break;
// //                 case 'mark-read':
// //                     clearInterval(interval)
// //                     await fetch(`${serverLink}/mark-read/`, {
// //                         method: 'GET',
// //                     });
// //                     await notifee.stopForegroundService()
// //                     break;
// //                 case 'chats':
// //                     navigate('Chats');
// //                     console.log('chats should be naviagted ');
// //                     break;
// //                 case 'reply': {
// //                     try {

// //                         const user = await getOrCreateUser();

// //                         await fetch(`${networkUrl}/message`, {
// //                             method: 'POST',
// //                             headers: {
// //                                 'Content-Type': 'application/json',
// //                             },
// //                             body: JSON.stringify({
// //                                 text: detail.input,
// //                                 senderId: user.userId,
// //                                 senderName: user.userName ?? '',
// //                             }),
// //                         });

// //                         console.log("Message sent successfully");

// //                     } catch (error) {
// //                         console.log("Reply failed:", error);
// //                     } finally {
// //                         try {
// //                             if (detail.notification?.id) {
// //                                 console.log(detail.notification?.id)
// //                                 await notifee.cancelNotification(detail.notification.id);
// //                                 console.log(detail.notification?.id, "cleanded")
// //                             }
// //                         } catch (e) {
// //                             console.log("Failed to cancel notification:", e);
// //                         }
// //                     }
// //                     break;
// //                 }
// //                 default:
// //                     break;
// //             }
// //         }
// //         else if (type === EventType.PRESS) {
// //             console.log('App opened ,and notoficaon was pressed , foreground listener : passing=>  ', detail?.notification);
// //         }
// //     } catch (error) {
// //         console.log('error related to foregorund press event listner', error);
// //     }
// // })


// // // ongoing service simulation ( downloading notification )
// // let interval;
// // notifee.registerForegroundService((notification) => {
// //     return new Promise((resolve) => {

// //         let progress = 0;

// //         interval = setInterval(async () => {
// //             progress += 10;

// //             await notifee.displayNotification({
// //                 id: notification.id,
// //                 title: 'Downloading...',
// //                 body: `${progress}% completed`,
// //                 android: {
// //                     ...notification.android,
// //                     progress: {
// //                         max: 100,
// //                         current: progress,
// //                     },
// //                 },
// //             });

// //             if (progress >= 100) {
// //                 clearInterval(interval);
// //                 await notifee.stopForegroundService();
// //                 resolve();
// //             }
// //         }, 1500);
// //     });
// // });

import {
  registerFirebaseBackgroundHandler,
  registerNotifeeBackgroundEvents,
  registerNotifeeForegroundEvents,
  registerForegroundService,
} from './src/utils/notificationService';

registerFirebaseBackgroundHandler();
registerNotifeeBackgroundEvents();
registerNotifeeForegroundEvents();
registerForegroundService();


AppRegistry.registerComponent(appName, () => App);
