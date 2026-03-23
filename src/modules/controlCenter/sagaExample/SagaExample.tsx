import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useCallback } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../utils/types';

import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { getUserList } from '../../../store/sagas/actions';
import { useSelector } from 'react-redux';
import { USER_LIST_REQUEST } from '../../../store/sagas/constants';

type MainStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SagaExample = () => {
    const { top, bottom } = useSafeAreaInsets()
    const navigation = useNavigation<MainStackNavigationProp>()


    // Then use hooks for calling function like below:
    const dispatch = useDispatch();
    useEffect(() => {
        // dispatch(getUserList());
        dispatch({type : USER_LIST_REQUEST});
    }, []);
    const users = useSelector((state: any) => state.users.users);

    console.log(users);
    const renderItem = useCallback(({ item }: any) => (
        <Text>{item?.email}</Text>
    ), [])

    return (
        <View style={{ flex: 1 }}>
            <View style={{
                flexDirection: 'row', justifyContent: 'space-between',
                height: 50 + top, paddingTop: top - 20,
                backgroundColor: '#rgba(14, 58, 0, 0.47)'
            }}>
                <TouchableOpacity
                    onPress={(() => navigation.pop())}>
                    <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 20, fontWeight: 900 }}>
                        Saga Example
                    </Text>
                </TouchableOpacity>
            </View>
            <View style={{ flex: 1 }}>
                <FlatList
                    data={users}
                    keyExtractor={e => e.id}
                    ListHeaderComponent={({ item }) => (
                        <Text>{item?.id}</Text>
                    )}
                    StickyHeaderComponent={({ item }) => (
                        <Text>{item?.id}</Text>
                    )}
                    renderItem={renderItem}
                />
            </View>
        </View >
    )
}

export default SagaExample

const styles = StyleSheet.create({})