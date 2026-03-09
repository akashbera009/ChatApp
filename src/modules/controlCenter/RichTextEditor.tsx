import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { RichEditor, RichToolbar } from "react-native-pell-rich-editor";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RootStackParamList } from '../../utils/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Button, Modal } from 'react-native-paper';
import WebView from 'react-native-webview';

type MainStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RichTextEditor = () => {
    const textEditorRef = useRef<RichEditor | null>(null)
    const [textContent, setTextContent] = useState<string>('')
    const [isEditing, setIsEditing] = useState<boolean>(false)

    const [modalOpen, setModalOpen] = useState(false)
    const { top, bottom } = useSafeAreaInsets()
    const navigation = useNavigation<MainStackNavigationProp>()
 
    useEffect(() => {
        const timer = setTimeout(() => {
            // textEditorRef?.current?.command(`document.body.style.backgroundColor = "yellow";`);
            textEditorRef?.current?.setContentHTML('<P>set by refs </P>')
            textEditorRef?.current?.insertImage(
                'https://imgs.search.brave.com/jVFBSCsWLVIm0V_8EDl9hAXC4cnGgQ34Djm_UIm_EZU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA2LzI0LzY5LzM3/LzM2MF9GXzYyNDY5/Mzc3Ml9OYUczUEU3/U1JBcUhBU3VJVGg3/QWVFNWU1MnE0Z0VQ/eS5qcGc',
                "width:100%; height:200px; border-radius:10px;"
            )
            textEditorRef?.current?.insertLink('google', 'https://google.com')
            textEditorRef?.current?.insertText('inserted text ')
        }, 2000);
        return () => clearTimeout(timer)
    }, [])

    const sendMessageFromEditor = () => {
        textEditorRef.current?.command(`
      window.ReactNativeWebView.postMessage("Hello from the editor!");
    `);
        console.log('message sent ');
        setIsEditing(prev=> !prev )
    };
    const changeColor = () => {
        textEditorRef.current?.commandDOM(`document.body.style.color = "red";`);
    };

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
            <Button onPress={sendMessageFromEditor}>
                <Text>sendMessageFromEditor</Text>
            </Button>
            <RichEditor
                ref={textEditorRef}
                style={{ flex: 1 }}
                // initialContentHTML="<p>Write something</p>"
                // html ='<h1>Hello world boys</h1>'
                placeholder='placeholder text '
                initialFocus={true}
                disabled={isEditing}
                enterKeyHint={'next'}
                editorStyle={{
                    color: '#091cad',
                    backgroundColor: '#d8fbc97c',
                    placeholderColor: '#198fde66',
                    cssText: 'css text ',
                    initialCSSText: 'initial css text',
                    contentCSSText: `font-size: 18px;color: #333;line-height: 36px;`,
                    // cssText:`body {background: #fafafa;}`
                }}
                onChange={(e) => {
                    setTextContent(e)
                }}
                onHeightChange={(e) => {
                    console.log('height changed ', e);
                }}
                onMessage={(event) => {
                    console.log(event);
                }}
                useContainer={false}
                initialHeight={200}
                pasteAsPlainText={false}

                onPaste={(e) => {
                    console.log('pasted item', e);
                }}
                onKeyUp={(e) => {
                    console.log('onkeyup', e);
                }}
                onInput={(e) => {
                    console.log('onInput', e);
                }}
                onFocus={() => {
                    console.log('onFocus');
                }}
                onBlur={() => {
                    console.log('onBlur');
                }}
                onLink={(e) => {
                    console.log('onLink click', e);
                }}
                onCursorPosition={(scrollY) => {
                    console.log('onCursorPosition', scrollY);
                }}

            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <Button
                    onPress={() => setModalOpen(true)}>
                    <Text>view edits</Text>
                </Button>
                <RichToolbar
                    editor={textEditorRef}
                />
            </KeyboardAvoidingView>
            <Modal
                visible={modalOpen}
                onDismiss={() => setModalOpen(false)}
                style={{ justifyContent: 'center', alignItems: 'center' }}
            >
                <View style={{
                    height: '90%', width: 320, backgroundColor: '#ffff',
                    borderRadius: 16, overflow: 'hidden',
                    padding: 16
                }}>
                    <WebView
                        source={{
                            html: textContent
                        }}
                        scalesPageToFit
                    />
                </View>
            </Modal>
        </View>
    )
}

export default RichTextEditor

const styles = StyleSheet.create({})