import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Button } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../../utils/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
type MainStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const PaperComponent = () => {
    const navigation = useNavigation<MainStackNavigationProp>()
    return (
        <View style={{ marginVertical: 20, justifyContent: "center", alignItems: "center" }}>
            <Button onPress={() => {
                navigation.navigate('TextEditor')
            }}>
                Text Editor
            </Button>
            <Button onPress={() => {
                navigation.navigate('SagaExample')
            }}>
                SagaExample
            </Button>
        </View>
    )
}

export default PaperComponent

const styles = StyleSheet.create({})