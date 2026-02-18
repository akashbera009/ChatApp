import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';

import notifee, { AndroidImportance, TimestampTrigger, TriggerType } from '@notifee/react-native';

interface Message {
    id: string;
    user: string;
    text: string;
}

const GroupChat = () => {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', user: 'Alice', text: 'Hey everyone 👋' },
        { id: '2', user: 'Bob', text: 'Hello! What’s up?' },
        { id: '3', user: 'You', text: 'Just testing this group chat 😄' },
    ]);

    const [input, setInput] = useState('');

    const sendMessage = () => {
        if (!input.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            user: 'You',
            text: input,
        };

        setMessages(prev => [newMessage, ...prev]);
        setInput('');
    };

    const renderItem = ({ item }: { item: Message }) => {
        const isMe = item.user === 'You';

        return (
            <View
                style={[
                    styles.messageContainer,
                    isMe ? styles.myMessage : styles.otherMessage,
                ]}
            >
                <Text style={styles.user}>{item.user}</Text>
                <Text style={styles.text}>{item.text}</Text>
            </View>
        );
    };
    const scheduleGroupMessage = async () => {
        const punchTime = Date.now()
        const trigger: TimestampTrigger = {
            type: TriggerType.TIMESTAMP,
            timestamp: punchTime + 3000,
        };

        const channelId = await notifee.createChannel({
            id: 'chats',
            name: 'Chats Channel',
            importance: AndroidImportance.HIGH
        });
        await notifee.createTriggerNotification({
            title: 'Scheduled Notification',
            body: `Scheduled at ${new Date(punchTime).toLocaleString()}`,
            android: {
                channelId,
                pressAction: { id: 'default' },
                importance: AndroidImportance.HIGH,
                actions: [
                    {
                        title: 'mark as read',
                        pressAction: { id: 'mark-read' }
                    },
                    {
                        title: 'Reply',
                        pressAction: { id: 'reply' }
                    }
                ]
            },
        }, trigger
        )
    }

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <TouchableOpacity onPress={scheduleGroupMessage}>
                <Text style={{ color: '#ffffff', fontSize: 16, marginVertical: 'auto', marginLeft: 40, fontWeight: 900 }}
                >Schedule a group message
                </Text>
            </TouchableOpacity>

            <FlatList
                inverted
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 10 }}
            />

            <View style={styles.inputContainer}>
                <TextInput
                    value={input}
                    onChangeText={setInput}
                    placeholder="Type a message..."
                    style={styles.input}
                />
                <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

export default GroupChat;

const styles = StyleSheet.create({
    messageContainer: {
        marginVertical: 6,
        padding: 10,
        borderRadius: 10,
        maxWidth: '80%',
    },
    myMessage: {
        backgroundColor: '#59a8fc',
        alignSelf: 'flex-end',
    },
    otherMessage: {
        backgroundColor: '#E5E5EA',
        alignSelf: 'flex-start',
    },
    user: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 3,
        color: '#200101',
    },
    text: {
        color: 'black',
    },
    inputContainer: {
        minHeight: 80,
        flexDirection: 'row',
        padding: 8,
        borderTopWidth: 1,
        borderColor: '#ddd',
    },
    input: {
        flex: 1,
        backgroundColor: '#F2F2F2',
        paddingHorizontal: 10,
        borderRadius: 8,
    },
    sendButton: {
        marginLeft: 8,
        backgroundColor: '#007AFF',
        paddingHorizontal: 16,
        justifyContent: 'center',
        borderRadius: 8,
    },
});
