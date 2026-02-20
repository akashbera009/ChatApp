import React, { useCallback, useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import notifee, { AndroidBadgeIconType, AndroidCategory, AndroidColor, AndroidImportance, AndroidVisibility } from '@notifee/react-native';

export const CustomThemeNotification = () => {
    const callThemedNotificaiton = async () => {
        await notifee.requestPermission()
        const channelId = await notifee.createChannel({
            id: `id${Date.now()}`,
            name: 'secret 234546',
            badge: true, // badge ,
            importance: AndroidImportance.HIGH, // importance
            visibility: AndroidVisibility.SECRET,
            // behaviour 
            sound: 'hollow',
            vibration: true,
            vibrationPattern: [300, 500],
            lights: true,
            lightColor: AndroidColor.RED,
        });
        await notifee.displayNotification({
            title: '<span style="color:#4caf50;"><b>Styled HTML Title</b></span> &#128576;',
            subtitle: '&#129395;',
            body:
                'The <span style="text-decoration: line-through;">body can</span> also be ' +
                '<span style="color:#ffffff; background-color:#9c27b0;"><i>styled too</i></span> &#127881;!',
            android: {
                channelId,
                color: '#af724c',
                smallIcon: 'ic_launcher_foreground',
                largeIcon: 'https://imgs.search.brave.com/u2tjOLnBiYESXy8qC1uF1k7phFV09UOW7uVXDTAyJE0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91eHdp/bmcuY29tL3dwLWNv/bnRlbnQvdGhlbWVz/L3V4d2luZy9kb3du/bG9hZC9icmFuZHMt/YW5kLXNvY2lhbC1t/ZWRpYS9nb29nbGUt/ZmlyZWJhc2UtaWNv/bi5zdmc',
                badgeIconType: AndroidBadgeIconType.SMALL,  // badge 
                importance: AndroidImportance.HIGH,// importance
                visibility: AndroidVisibility.SECRET, // visibility
                // behaviour 
                sound: 'hollow',
                autoCancel: false, // after pressing notificatio , it wil not close 
                ongoing: true,
                vibrationPattern: [300, 500],
                lights: [AndroidColor.RED, 300, 600],

                // asForegroundService: true,
                category: AndroidCategory.CALL,
                fullScreenAction: {
                    id: 'full-screen',
                    launchActivity: 'com.awesome.app.FullScreenActivity',
                },
                actions: [
                    {
                        title: '<b>Dance</b> &#128111;',
                        icon: 'https://i.ibb.co/Df1ghw7z/firebase-studio-icon.png',
                        pressAction: { id: 'dance' },
                    },
                    {
                        title: '<span style="color:#f44336;"><b>Cry</b> &#128557;</b></span>',
                        pressAction: { id: 'cry' },
                    },
                ],
            },
        });

    }

    return (
        <View style={styles.container}>
            <Text style={{ color: '#232121' }}>
                HTML designed notification (for android only)
            </Text>
            <TouchableOpacity
                style={styles.button}
                onPress={callThemedNotificaiton}
            >
                <Text style={{ textAlign: 'center', color: '#ffffff' }}>
                    custom notificaiton
                </Text>
            </TouchableOpacity>

        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: .8,
        backgroundColor: "#97ceee",
        paddingHorizontal: 16,
    },
    button: {
        justifyContent: 'center',
        minWidth: '100%',
        backgroundColor: "#2fa2e5",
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