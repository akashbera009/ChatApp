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
    ActivityIndicator,
    Image
} from 'react-native';
import { socketLink } from '../../utils/common';
import { getOrCreateUser } from '../../utils/user';
import Images from '../../utils/localImage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { user } from '../../utils/types';
import { useDispatch } from 'react-redux';
import { getMessages } from '../../store/sagas/actions';
import { useAppSelector } from '../../store';
import { MESSAGE_PREPEND } from '../../store/sagas/constants';
import { vh } from '../../utils/dimensions';
import { MessageItem } from './MessageItem';
export interface Message {
    id: string;
    text: string;
    senderId: string;
    senderName: string;
    createdAt: string;
}
const GroupChat = () => {
    const [currentUser, setCurrentUser] = useState<user | null>(null);
    const { top } = useSafeAreaInsets()
    const [input, setInput] = useState('');

    //pagination related 
    // const [isDataFetching, setIsDataFetching] = useState(false)
    const pageNo = useRef<number>(1)
    const [limit] = useState(10)

    const [isConnClose, setIsConnClose] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')
    const ws = useRef<WebSocket | null>(null);
    const reconnectTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const shouldReconnect = useRef(true);
    const lastPageFetched = useRef<number>(1)
    const onEndReachedCalledDuringMomentum = useRef(true);

    const listRef = useRef<FlatList>(null)
    const dispatch = useDispatch()
    const { messages, initialLoading: loading, paginationLoading: isDataFetching } = useAppSelector(s => s.messages)

    console.log('component level messages are', messages);

    // API based initial message fetch 
    const fetchMessages = useCallback(async (page = 1) => {
        console.log('the page no for which we are fetching is ', pageNo?.current, '\nand the previous page no is ', lastPageFetched?.current);
        if (!currentUser?.userId || isDataFetching) return;
        if (!currentUser?.userId) return
        try {
            // setIsDataFetching(true)
            if (page === 1 || page !== lastPageFetched?.current) {

                await dispatch(getMessages({ page, limit }))

                lastPageFetched.current = page

                console.log('lets scroll to index ', lastPageFetched?.current * limit - 1);
            } else {
                console.log('same page fetched . no merge');
            }

        } catch (error) {
            console.log("Error fetching messages:", error);
            setErrorMessage('Network error')
        } finally {
            // setLoading(false)
            // setIsDataFetching(false)
            setErrorMessage('')
        }
    }, [currentUser?.userId, isDataFetching])

    // initial message load
    useEffect(() => {
        if (!currentUser?.userId) return;

        const loadMessages = async () => {
            try {
                // setLoading(true);
                await fetchMessages();
                setErrorMessage('')
            } catch (error) {
                console.log("Error loading messages:", error);
                setErrorMessage('Error loading message')
            } finally {
                // setLoading(false);
            }
        };

        loadMessages();
    }, [currentUser?.userId]);

    // pagination  part 
    const increasePageNo = () => {
        pageNo.current = pageNo?.current + 1
    }
    //  fetch and merge new message 
    const fetchNewMessageAndMerge = () => {
        increasePageNo()
        fetchMessages(pageNo?.current)
    }

    // user info fetch from device 
    useEffect(() => {
        const init = async () => {
            try {
                // setLoading(true);
                const user: user = await getOrCreateUser();
                console.log('current user', user);
                if (user?.fcmToken !== null)
                    setCurrentUser(user);
                setErrorMessage('')
            } catch (error) {
                console.log("Error initializing user:", error);
                setErrorMessage('user fetching error')
            } finally {
                // setLoading(false);
            }
        };

        init();
    }, []);

    // socket connect-reconnect function
    const connectWebSocket = () => {
        console.log("Trying to connect...");

        ws.current = new WebSocket(socketLink);

        ws.current.onopen = () => {
            console.log("Connected to WebSocket");
            setIsConnClose(false);
        };

        ws.current.onmessage = (event) => {
            const parsed = JSON.parse(event.data);

            if (parsed.type === "receive_message") {
                // dispatch({ type: MESSAGE_PREPEND, payload: parsed.data });
            }
        };

        ws.current.onerror = (err) => {
            console.log("WS error:", err);
        };

        ws.current.onclose = () => {
            console.log("WS disconnected");
            setIsConnClose(true);

            if (shouldReconnect.current) {
                console.log("Reconnecting in 2 seconds...");
                reconnectTimeout.current = setTimeout(() => {
                    connectWebSocket();
                }, 2000);
            }
        };
    };
    useEffect(() => {
        shouldReconnect.current = true;
        connectWebSocket();

        return () => {
            shouldReconnect.current = false;

            if (reconnectTimeout.current) {
                clearTimeout(reconnectTimeout.current);
            }

            ws.current?.close();
        };
    }, []);
    // // socket connection 
    // useEffect(() => {
    //     ws.current = new WebSocket(socketLink);

    //     ws.current.onopen = () => {
    //         console.log("Connected to WebSocket");
    //         setIsConnClose(false)
    //     };

    //     ws.current.onmessage = (event) => {
    //         const parsed = JSON.parse(event.data);
    //         console.log('parsed message ', parsed);

    //         if (parsed.type === "receive_message") {
    //             setMessages(prev => [parsed.data, ...prev]);
    //         }
    //     };

    //     ws.current.onerror = (err) => {
    //         console.log("WS error:", err);
    //     };

    //     ws.current.onclose = () => {
    //         console.log("WS disconnected");
    //         setIsConnClose(true)
    //     };

    //     return () => {
    //         ws.current?.close();
    //         setErrorMessage('')
    //     };
    // }, []);
    // handshake upon connection establishment 
    useEffect(() => {
        if (currentUser && ws.current?.readyState === WebSocket.OPEN) {
            ws.current?.send(
                JSON.stringify({
                    type: "register",
                    userId: currentUser?.userId,
                    userName: currentUser?.userName,
                    fcm_token: currentUser?.fcmToken,
                })
            )
            console.log('handshake complete for fcm ', currentUser?.fcmToken);
        }
    }, [currentUser])

    // retry if socjket failed 
    const retryConnection = () => {
        fetchMessages()
    }

    // socket based message send 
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


    const renderItem = useCallback(({ item }: { item: Message }) => {
        return (
            <MessageItem item={item} currentUserId={currentUser?.userId ?? ''} />
        )
    }, [currentUser?.userId])

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: '#c9cac6' }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={50 + top}
        >
            {isConnClose &&
                <View style={{ height: 50, backgroundColor: '#f4050582', justifyContent: 'center', alignItems: 'flex-start' }}>
                    <Text style={{ fontSize: 16, color: '#ffffff', marginLeft: 20 }}>Socket Not connected </Text>
                    <TouchableOpacity
                        style={{ position: 'absolute', right: 20, padding: 8, borderWidth: 1, borderColor: '#0000008a', borderRadius: 10, backgroundColor: '#000000' }}
                        onPress={retryConnection}>
                        <Text style={{ color: '#ececec' }}>try again</Text>
                    </TouchableOpacity>
                </View>
            }
            {errorMessage &&
                <View style={{ height: 50, backgroundColor: '#f4a00582', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, color: '#ffffff' }}>{errorMessage} </Text>
                </View>
            }
            {!currentUser?.userId && <Text>userId not found</Text>}
            {loading ?
                <View style={{ flexGrow: 1 }}>
                    <ActivityIndicator size="large" />
                </View>
                :
                <FlatList
                    inverted
                    ref={listRef}
                    data={messages}
                    keyExtractor={(item) => item?.senderId + item.id}
                    renderItem={renderItem}
                    // contentContainerStyle={{ padding: 10, paddingTop: vh(60) }}
                    windowSize={15}
                    initialNumToRender={10}
                    maxToRenderPerBatch={10}
                    onEndReachedThreshold={.4}
                    onMomentumScrollBegin={() => {
                        onEndReachedCalledDuringMomentum.current = false;
                    }}
                    onEndReached={() => {
                        console.log('end reached ');
                        if (!onEndReachedCalledDuringMomentum?.current && !isDataFetching) {
                            fetchNewMessageAndMerge();
                            onEndReachedCalledDuringMomentum.current = true;
                        }
                    }}
                    ListEmptyComponent={() => (
                        <View>
                            <Text>Nothing is there , start a new chat </Text>
                        </View>
                    )}
                    ListFooterComponent={() => (
                        isDataFetching && (
                            <View style={{ paddingVertical: 16 }}>
                                <ActivityIndicator size='large' />
                            </View>
                        )
                    )
                    }
                    maintainVisibleContentPosition={{ minIndexForVisible: 1, autoscrollToTopThreshold: 10, }}
                />
            }

            <View style={styles.inputContainer}>
                <TextInput
                    value={input}
                    onChangeText={setInput}
                    placeholder="Type a message..."
                    placeholderTextColor={'#000000bf'}
                    style={styles.input}
                />
                <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                    <Image source={Images.send} style={{ height: 25, width: 25, tintColor: '#ffffff' }} />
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
    time: {
        fontSize: 11,
        marginBottom: 3,
        color: '#200101c0',
        textAlign: 'right'
    },
    user: {
        textAlign: 'left',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 3,
        color: '#011da6',
    },
    text: {
        color: 'black',
    },
    inputContainer: {
        minHeight: 70,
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
