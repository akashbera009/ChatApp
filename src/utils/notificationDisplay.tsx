import notifee, { AndroidBadgeIconType, AndroidImportance } from '@notifee/react-native';

// type notofication = 
type notificationType = {
  body: string | undefined;
  title: string | undefined;
  message: string;
}
export const displayNOtification = async ({ title, body, message }: notificationType) => {

  try {
    // Required for iOS
    await notifee.requestPermission()

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'chats',
      name: 'Chatting Channel',
      importance: AndroidImportance.HIGH,
    });

    // Display a notification
    await notifee.displayNotification({
      title: title || 'Notification Title',
      body: body || 'Main body content of the notification',
      android: {
        channelId,
        color: '#af724c',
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
  } catch (error) {
    console.log(error)
  }
}