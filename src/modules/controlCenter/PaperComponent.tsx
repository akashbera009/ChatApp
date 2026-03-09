import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Button } from 'react-native-paper'

const PaperComponent = () => {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Button onPress={() => { }}>
                Press Me
            </Button>
        </View>
    )
}

export default PaperComponent

const styles = StyleSheet.create({})