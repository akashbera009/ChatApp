import notifee from '@notifee/react-native';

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
      id: 'default',
      name: 'Default Channel',
    });

    // Display a notification
    await notifee.displayNotification({
      title: title || 'Notification Title',
      body: body + " " + message || 'Main body content of the notification',
      android: {
        channelId,
// ic_launcher_foreground
        pressAction: {
          id: 'default',
        },
      },
    });
  } catch (error) {
    console.log(error)
  }
}