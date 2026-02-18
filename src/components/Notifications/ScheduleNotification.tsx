import React, { useCallback, useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Platform,
} from "react-native";
import DateTimePicker from '@react-native-community/datetimepicker';
import notifee, { RepeatFrequency, TimestampTrigger, TriggerType } from '@notifee/react-native';

const ScheduleNotification = () => {
    const [showPicker, setShowPicker] = useState(false);
    const [selectedTime, setSelectedTime] = useState(new Date());

    const onTimeChange = (event: any, date: any) => {
        setShowPicker(false);
        if (date) {
            setSelectedTime(date);
            scheduleNotification(date);
        }
    };

    const [futureNotifications, setFutureNotifications] = useState<any[]>([]);
    const scheduleNotification = async (date: any) => {
        const trigger: TimestampTrigger = {
            type: TriggerType.TIMESTAMP,
            timestamp: date.getTime(),
            repeatFrequency: RepeatFrequency.WEEKLY,
            alarmManager: {
                allowWhileIdle: true
            }
        };

        const channelId = await notifee.createChannel({
            id: 'default',
            name: 'Default Channel',
        });

        await notifee.createTriggerNotification(
            {
                id: `date${Date.now()}`,
                title: 'Scheduled Notification',
                body: `Scheduled at ${date.toLocaleTimeString()}`,
                android: {
                    channelId,
                    pressAction: { id: 'default' },
                },
            },
            trigger
        );
        UpdateNotifactioCenter()
        console.log("Notification scheduled at:", date.toLocaleTimeString());

    }
    const UpdateNotifactioCenter = useCallback(() => {
        notifee.getTriggerNotifications().then(a => {
            setFutureNotifications(a)
            console.log('all triggered notif ', a)
        })
    }, [])
    useEffect(() => {
        UpdateNotifactioCenter()
    }, [UpdateNotifactioCenter])

    return (
        <View style={styles.container}>
            <Text style={{ marginVertical: 10 }}> Schedule notification for later </Text>
            <TouchableOpacity
                style={styles.button}
                onPress={() => setShowPicker(true)}
            >
                <Text style={{ textAlign: 'center', fontSize: 18 }}>
                    Pick Time & Schedule Notification ⌛
                </Text>
            </TouchableOpacity>
            <View style={{ width: '100%', backgroundColor: '#83808054', marginBottom: 10 }}>
                {futureNotifications.map((item, idx) => (
                    <Text
                        key={idx}
                        style={{
                            marginHorizontal: 'auto', marginVertical: 5, borderWidth: 1, paddingHorizontal: 15, backgroundColor: '#0000002d',
                            borderRadius: 5

                        }}
                    >{item.notification.body}</Text>
                ))}
            </View>
            <View style={{ flexDirection: 'row'  , justifyContent : 'space-around'}}>
                <TouchableOpacity
                    style={[styles.button , {maxWidth : '45%'}]}
                    onPress={() => notifee.cancelTriggerNotification('date1771224334064')}
                >
                    <Text
                        numberOfLines={2}
                        style={{ textAlign: 'center' }}>
                        Cancel any specific notifications by id
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, { backgroundColor: '#e1a8a8' ,maxWidth : '45%' }]}
                    onPress={() => notifee.cancelTriggerNotifications()}
                >
                    <Text style={{ textAlign: 'center', color: '#e71a1a', shadowColor: '#000000' }}>
                        ❌ Cancel all triggered notifications
                    </Text>
                </TouchableOpacity>
            </View>

            {showPicker && (
                <DateTimePicker
                    value={selectedTime}
                    mode="time"
                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                    onChange={onTimeChange}
                />
            )}


        </View>
    );
};

export default ScheduleNotification;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#cadacc",
        paddingHorizontal: 16,
        marginVertical: 10
    },
    button: {
        justifyContent: 'center',
        // minWidth: '100%',
        backgroundColor: "#ec86ad",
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