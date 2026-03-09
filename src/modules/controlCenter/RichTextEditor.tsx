import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef } from 'react'
import { RichEditor, RichToolbar } from "react-native-pell-rich-editor";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RootStackParamList } from '../../utils/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

type MainStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RichTextEditor = () => {
    const textEditorRef = useRef<RichEditor | null>(null)
    const { top, bottom } = useSafeAreaInsets()
    const navigation = useNavigation<MainStackNavigationProp>()
    return (
        <View style={{ flex: 1 }}>
            <View style={{
                flexDirection: 'row', justifyContent: 'space-between',
                height: 50 + top, paddingTop: top - 20,
                backgroundColor: '#rgb(244, 154, 105)'
            }}>
                <TouchableOpacity
                    onPress={(() => navigation.pop())}>
                    <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 20, fontWeight: 900 }}>
                        Text Editor
                    </Text>
                </TouchableOpacity>
            </View>
            <Text style={{ fontSize: 18, textAlign: 'center', backgroundColor: '#f9fdbe' }}>RichTextEditor</Text>

            <RichEditor
                ref={textEditorRef}
                initialContentHTML="<p>Hello world</p>"
                style={{ flex: 1 }}
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <RichToolbar
                    ref={textEditorRef}
                />
            </KeyboardAvoidingView>
        </View>
    )
}

export default RichTextEditor

const styles = StyleSheet.create({})