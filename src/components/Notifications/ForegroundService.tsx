import React, { useCallback, useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import notifee from '@notifee/react-native';

export const ForegroundService = () => {
    // const startForegroundNotification = async () => {
    //     const channelId = await notifee.createChannel({
    //         id: 'foreground-channel',
    //         name: 'Foreground Service Channel',
    //         importance: AndroidImportance.HIGH,
    //     });
    //     await notifee.displayNotification({
    //         title: 'Foreground Service Running',
    //         body: 'This will stay until stopped',
    //         android: {
    //             channelId,
    //             asForegroundService: true,
    //             ongoing: true,
    //             pressAction: {
    //                 id: 'default',
    //             },
    //         },
    //     });

    // }
    const startForegroundNotification = async () => {

        const channelId = await notifee.createChannel({
            id: 'progress-channel',
            name: 'Progress Channel',
            importance: 4,
        });

        await notifee.displayNotification({
            title: 'Starting Download...',
            body: '0% completed',
            android: {
                channelId,
                asForegroundService: true, // must 
                progress: {
                    max: 100,
                    current: 0,
                },
                pressAction: {
                    id: 'default',
                },
                actions: [
                    {
                        title: '<b>Mark as Read</b> &#128111;',
                        pressAction: { id: 'mark-read' },
                    },
                    {
                        title: '<span style="color:#f44336;"><b>Cancel</b></span>',
                        pressAction: { id: 'cancel' },
                    },
                    {
                        title: '<span style="color:#f44336;"><b>Reply</b></span>',
                        pressAction: { id: 'reply' },
                    },
                ],
            },
        });
    };

    return (
        <View style={styles.container}>
            <Text style={{ color: '#232222' }}>
                Service notification (download [added with action buttons])
            </Text>
            <TouchableOpacity
                style={styles.button}
                onPress={startForegroundNotification}
            >
                <Text style={{ textAlign: 'center', color: '#ffffff' }}>
                    foreground notificaiton
                </Text>
            </TouchableOpacity>

        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f1c6",
        paddingHorizontal: 16,
        marginVertical : 10 
    },
    button: {
        justifyContent: 'center',
        minWidth: '100%',
        backgroundColor: "#e5692f",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 3,
    },
})