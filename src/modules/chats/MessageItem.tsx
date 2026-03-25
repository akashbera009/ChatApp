import React from "react";
import { Message } from "./GroupChat";
import { Text,View } from "react-native";
import { StyleSheet } from "react-native";

// Outside GroupChat component — this is key, not inside it
export const MessageItem = React.memo(({ item, currentUserId }: {
    item: Message,
    currentUserId: string
}) => {
    const isMe = item.senderId === currentUserId;
    const rawTime = new Date(item.createdAt).toLocaleTimeString();
    const parts = rawTime.split(/[: ]+/);
    const finalTime = `${parts[0]}:${parts[1]} ${parts.at(-1)?.substring(2, 5)}`;

    return (
        <View style={[
            styles.messageContainer,
            isMe ? styles.myMessage : styles.otherMessage,
        ]}>
            <Text style={styles.user}>{isMe ? 'Me' : item.senderName}</Text>
            <Text style={styles.text}>{item.text}</Text>
            <Text style={styles.time}>{finalTime}</Text>
        </View>
    );
}, (prevProps, nextProps) => {
    // Only re-render if these specific props changed
    return prevProps.item.id === nextProps.item.id &&
        prevProps.currentUserId === nextProps.currentUserId;
});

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
})