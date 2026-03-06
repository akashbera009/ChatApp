// CounterScreen.js
import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { usersSlice } from '../../store/slices/users.slice';

export default function CounterScreen() {
    const { list } = useSelector((state: any) => state.users);
    const dispatch = useDispatch();
    const navigation = useNavigation();
    useEffect(() => {
        dispatch(usersSlice.actions.getUserListAction());
    }, []);
    return (
        <View
            style={{
                padding: 20,
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1,
            }}
        >
            {list.isLoading ? (
                <Text>Loading...</Text>
            ) : list.data && list.data.length > 0 ? (
                <View>
                    {list.data.map((user: any) => (
                        <TouchableOpacity
                            key={user.id}
                            //   onPress={() => navigation.navigate('UserDetails', { id: user.id })}
                            style={{ marginVertical: 8 }}
                        >
                            <Text>{user.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            ) : (
                <Text>No users found!</Text>
            )}
        </View>
    );
}