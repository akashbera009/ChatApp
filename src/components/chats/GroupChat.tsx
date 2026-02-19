import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator
} from 'react-native';
import { serverLink, socketLink } from '../../utils/common';
import { getOrCreateUser } from '../../utils/user';
import { postRequest } from '../../utils/api';
import { useFocusEffect } from '@react-navigation/native';
interface Message {
    id: string;
    text: string;
    senderId: string;
    senderName: string;
    createdAt: string;
}
interface user {
    userId: string,
    userName: string | null,
}

const GroupChat = () => {
    const [currentUser, setCurrentUser] = useState<user | null>(null);
    const [loading, setLoading] = useState(false)

    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState('');
    const ws = useRef<WebSocket | null>(null);


    const fetchMessages = useCallback(async () => {
        if (!currentUser?.userId) return
        try {
            setLoading(true)
            const response = await fetch(`${serverLink}/messages`);
            const data = await response.json();
            console.log('data', data.messages);

            // reverse because FlatList is inverted
            setMessages([...data.messages]);

            setLoading(false)
        } catch (error) {
            console.log("Error fetching messages:", error);
        }
    }, [currentUser?.userId])

    
    // useFocusEffect(() => {
    useEffect(() => {
        const init = async () => {
            try {
                setLoading(true);
                const user = await getOrCreateUser();
                console.log('current user', user);
                if (!user) return
                setCurrentUser(user);
            } catch (error) {
                console.log("Error initializing user:", error);
            } finally {
                setLoading(false);
            }
        };

        init();
    },[]);

    useEffect(() => {
        if (!currentUser?.userId) return;

        const loadMessages = async () => {
            try {
                setLoading(true);
                await fetchMessages();
                console.log('fetching done');

            } catch (error) {
                console.log("Error loading messages:", error);
            } finally {
                setLoading(false);
            }
        };

        loadMessages();
    }, [currentUser?.userId, fetchMessages]);



    useEffect(() => {
        ws.current = new WebSocket(socketLink);

        ws.current.onopen = () => {
            console.log("Connected to WebSocket");
        };

        ws.current.onmessage = (event) => {
            const parsed = JSON.parse(event.data);
            console.log('parsed message ' , parsed);
            
            if (parsed.type === "receive_message") {
                setMessages(prev => [parsed.data, ...prev]);
            }
        };

        ws.current.onerror = (err) => {
            console.log("WS error:", err);
        };

        ws.current.onclose = () => {
            console.log("WS disconnected");
        };

        return () => {
            ws.current?.close();
        };
    }, []);


    const sendMessage = () => {
        if (!input.trim() || !currentUser) return;

        if (ws.current?.readyState === WebSocket.OPEN) {
            ws.current.send(
                JSON.stringify({
                    type: "send_message",
                    text: input,
                    senderId: currentUser.userId,
                    senderName: currentUser.userName,
                })
            );
        }
        setInput('')
    };


    const renderItem = ({ item }: { item: Message }) => {
        const isMe = item.senderId === currentUser?.userId;

        return (
            <View
                style={[
                    styles.messageContainer,
                    isMe ? styles.myMessage : styles.otherMessage,
                ]}
            >
                <Text style={styles.user}>{item.senderName}</Text>
                <Text style={styles.text}>{item.text}</Text>
            </View>
        );
    };


    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: '#c9cac6' }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {/* <TouchableOpacity onPress={async () => {
                await postRequest(`${serverLink}/message`, {
                    text: 'lppooo2',
                    senderId: '1771411980678',
                    senderName:'User-17714',
                });
            }} style={styles.sendButton}>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
            </TouchableOpacity> */}
            {!currentUser?.userId && <Text>userId not found</Text>}
            {loading ?
                <ActivityIndicator size="large" />
                :
                <FlatList
                    inverted
                    data={messages}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={{ padding: 10 }}
                />
            }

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
        backgroundColor: '#c3f0b3',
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
        backgroundColor: '#029760',
        paddingHorizontal: 16,
        justifyContent: 'center',
        borderRadius: 8,
    },
});
