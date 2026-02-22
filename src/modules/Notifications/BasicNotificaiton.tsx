import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import notifee from '@notifee/react-native';
import { displayNOtification } from "../../utils/notificationDisplay";

const BasicNotificaiton = () => {
    const onDisplayNotification = () => {
        displayNOtification(
            {
                title: 'On Screen Title',
                body: 'body is : ',
                message: 'ON screen notificaiotn ',
            }
        )
    }

    const UpdateNOtificaiton = async () => {
        const channelId = await notifee.createChannel({
            id: 'default',
            name: 'Default Channel',
        });
        // Display a notification
        let notifyId: string = '123'
        notifyId = await notifee.displayNotification({
            id: '123',
            title: 'Notification Title',
            body: 'Main body content of the notification',
            android: {
                channelId,
            },
        });

        setTimeout(() => {
            notifee.displayNotification({
                id: notifyId,
                title: 'Notification Title Updated ',
                body: 'Main body Updated ',
                android: {
                    channelId,
                    sound: 'hollow',
                    color: '#af724c',
                    smallIcon: 'ic_launcher_foreground',
                    largeIcon: 'https://imgs.search.brave.com/u2tjOLnBiYESXy8qC1uF1k7phFV09UOW7uVXDTAyJE0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91eHdp/bmcuY29tL3dwLWNv/bnRlbnQvdGhlbWVz/L3V4d2luZy9kb3du/bG9hZC9icmFuZHMt/YW5kLXNvY2lhbC1t/ZWRpYS9nb29nbGUt/ZmlyZWJhc2UtaWNv/bi5zdmc',
                    //   smallIcon: '', // optional, defaults to 'ic_launcher'.
                    // pressAction is needed if you want the notification to open the app when pressed
                    pressAction: {
                        id: 'default',
                    },
                },
            });

        }, 2000);
    }

    const sendAndNOtificaiton = async () => {
        const channelId = await notifee.createChannel({
            id: 'default',
            name: 'Default Channel',
        });
        const notifiID = await notifee.displayNotification({
            id: '123',
            title: 'Notification Title',
            body: 'Main body content of the notification',
            android: {
                channelId,
            },
        });
        console.log(' notifiID ', notifiID, 'typeof notifiID ', typeof notifiID);

        setTimeout(() => {
            notifee.cancelNotification(notifiID)
        }, 3000);
    }
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={() => onDisplayNotification()}>
                <Text style={{ textAlign: 'center' }}>get notification</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={UpdateNOtificaiton}>
                <Text style={{ textAlign: 'center' }}>update notification</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={sendAndNOtificaiton}>
                <Text style={{ textAlign: 'center' }}>send & cancel notification</Text>
            </TouchableOpacity>

        </View>
    );
};

export default BasicNotificaiton;

const styles = StyleSheet.create({
    container: {
        flex : 1 , 
        backgroundColor: "#b9ceee",
        paddingHorizontal: 16,
        marginVertical : 10 ,
        paddingTop : 10
    },
    card: {
        minHeight: 200,
        minWidth: '100%',
        backgroundColor: "#eaeaea",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },
    button: {
        justifyContent: 'center',
        minWidth: '100%',
        backgroundColor: "#e3ee97",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 6,
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111827",
    },
    time: {
        fontSize: 12,
        color: "#6B7280",
    },
    message: {
        fontSize: 14,
        color: "#374151",
        lineHeight: 20,
    },
});
