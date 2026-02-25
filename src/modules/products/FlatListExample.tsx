import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { serverLink } from "../../utils/common";
import { useFocusEffect } from "@react-navigation/native";

type renderItemType = {
    createdAt: string;
    id: string
    senderId: string
    senderName: string
    text: string
}
export const FlatListExample = React.memo(() => {
    const [data, setData] = useState<renderItemType[]>([])
    const fetchAllMessage = useCallback(async () => {
        try {
            const res = await fetch(`${serverLink}/all-messages`);
            const data = await res.json();
            setData(data?.messages);
        } catch (e) {
            console.error(e);
        }
    }, []);
    useEffect(() => {
        fetchAllMessage()
    }, [fetchAllMessage])
    console.log('flatlist got rendered ')

    const renderItem = ({ item }: { item: renderItemType }) => {
        return (
            <View style={{
                marginHorizontal: 16, marginVertical: 5, backgroundColor: '#dfdae4', borderRadius: 10,
                alignItems: 'center', padding: 5
            }}>
                <Text>{item?.createdAt}</Text>
                <Text style={{ fontSize: 16, fontWeight: 900 }}>{item?.text}</Text>
                <Text>{item?.senderId}</Text>
            </View>
        )
    }
    const footerComponent = () => {
        return (
            <ActivityIndicator size='large' />
        )
    }
    return (
        <View style={{ height: 250, marginBottom: 50, backgroundColor: '#bec8f2' }}>
            <FlatList
                data={data}
                keyExtractor={item => item?.id}
                renderItem={renderItem}

                initialNumToRender={1}
                removeClippedSubviews={true}
                maxToRenderPerBatch={1}
                updateCellsBatchingPeriod={2000}
                windowSize={3}

                ListFooterComponent={footerComponent}
            />
        </View>
    )
})