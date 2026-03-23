import { KeyboardAvoidingView, Platform, StyleSheet, Text, TouchableOpacity, View,TouchableWithoutFeedback, Modal } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { actions, RichEditor, RichToolbar } from "react-native-pell-rich-editor";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RootStackParamList } from '../../utils/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Button } from 'react-native-paper';
import WebView from 'react-native-webview';

import FontFamilyStylesheet from './stylesheet.js';

type MainStackNavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RichTextEditor = () => {
    const textEditorRef = useRef<RichEditor | null>(null)
    const [textContent, setTextContent] = useState<string>('')
    const [isEditing, setIsEditing] = useState<boolean>(false)

    const [modalOpen, setModalOpen] = useState(false)
    const { top, bottom } = useSafeAreaInsets()
    const navigation = useNavigation<MainStackNavigationProp>()

    const fontFamily = 'Lexend-Thin';
    const initialCSSText = { initialCSSText: `${FontFamilyStylesheet}`, contentCSSText: `font-family: ${fontFamily}` }
    const previewHTML = `
        <html>
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=2, maximum-scale=1, user-scalable=no">
                    <style>
                        body{
                            margin:0;
                            padding:0;
                            font-family:${fontFamily};
                        }
                        img{
                            max-width:100%;
                            height:auto;
                        }
                </style>
            </head>
            <body>
            ${textContent}
            </body>
        </html>
        `;
    useEffect(() => {
        const timer = setTimeout(() => {
            // textEditorRef?.current?.command(`document.body.style.backgroundColor = "yellow";`);
            textEditorRef?.current?.setContentHTML('<P>set by refs </P>')
            textEditorRef?.current?.insertImage(
                'https://imgs.search.brave.com/qpspu6L5TgjAcWpuRlVyjeauapqfn9YLjXYJbpWsFSk/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi9mL2Y2L0Z1/bGxfY3ljbGVfb2Zf/YV9TdW5zZXRfb25f/dGhlX2hpZ2hfcGxh/aW5zX29mX3RoZV9N/b2phdmVfRGVzZXJ0/LmpwZy8xMjgwcHgt/RnVsbF9jeWNsZV9v/Zl9hX1N1bnNldF9v/bl90aGVfaGlnaF9w/bGFpbnNfb2ZfdGhl/X01vamF2ZV9EZXNl/cnQuanBn',
                "width:100%; height:200px; border-radius:10px;"
            )
            textEditorRef?.current?.insertLink('google', 'https://google.com')
            textEditorRef?.current?.insertText('inserted text ')
            textEditorRef?.current?.insertHTML('<h1>insertHTML<h1>')

            textEditorRef?.current?.blurContentEditor()
            textEditorRef?.current?.registerToolbar((e) => {
                console.log('register toolbar ,', e);
            })
        }, 2000);
        const timer2 = setTimeout(() => {
            textEditorRef?.current?.focusContentEditor()
        }, 4000);
        return () => {
            clearTimeout(timer)
            clearTimeout(timer2)
        }
    }, [])

    const sendMessageFromEditor = () => {
        textEditorRef.current?.command(`
      window.ReactNativeWebView.postMessage("Hello from the editor!");
    `);
        console.log('message sent ');
        setIsEditing(prev => !prev)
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
            <WebView>
                <RichEditor
                    ref={textEditorRef}
                    style={{ flex: 1 }}
                    // initialContentHTML="<p>Write something</p>"
                    // html ='<h1>Hello world boys</h1>'
                    placeholder='placeholder text '
                    initialFocus={true}
                    disabled={isEditing}
                    editorInitializedCallback={() => console.log('intializaed ')}
                    enterKeyHint={'next'}
                    editorStyle={
                        {
                            color: '#091cad',
                            backgroundColor: '#d8fbc97c',
                            placeholderColor: '#198fde66',
                            cssText: 'css text ',
                            initialCSSText: `${FontFamilyStylesheet}`,
                            contentCSSText: `font-family: ${fontFamily}`,
                            // cssText:`body {background: #fafafa;}`
                        }
                    }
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
            </WebView>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ marginBottom: 18 }}
            >
                <Button
                    onPress={() => setModalOpen(true)}>
                    <Text>view edits</Text>
                </Button>

                <RichToolbar
                    // editor={textEditorRef}
                    getEditor={() => textEditorRef.current}
                    actions={[
                        actions.keyboard,
                        actions.setBold,
                        actions.setItalic,
                        actions.insertBulletsList,
                        actions.insertOrderedList,
                        actions.insertLink,
                        actions.setStrikethrough,
                        actions.setUnderline,
                        actions.removeFormat,
                        actions.insertImage,
                        actions.insertVideo,
                        actions.checkboxList,
                        actions.undo,
                        actions.redo
                    ]}
                    onPressAddImage={() => { }}
                    onInsertLink={() => {
                        console.log('liink adding request received');
                    }}
                    disabled={isEditing}

                    iconSize={30}

                    iconTint='#e28a8a'
                    selectedIconTint='#0dda4b'

                    selectedButtonStyle={{
                        borderColor: '#000000',
                        borderWidth: 1,
                    }}
                    unselectedButtonStyle={{
                        borderColor: '#cf1818',
                        borderWidth: 1,
                    }}
                // actions={['bold', 'italic']}
                // renderAction={(action: any) => {
                //     return (
                //         <Text>{action}</Text>
                //     )
                // }}
                // iconMap={{
                //     bold: () => <Text>B</Text>,
                //     italic: () => <Text>I</Text>,
                // }}

                />

            </KeyboardAvoidingView>
            <Modal
                visible={modalOpen}
                animationType='slide'
                transparent={true}
                onRequestClose={() => setModalOpen(false)}
            >
                <TouchableWithoutFeedback onPress={() => setModalOpen(false)}>
                    <View style={styles.modalContainer}>
                        <TouchableWithoutFeedback>
                            <View style={styles.modalContent}>
                                <WebView
                                    originWhitelist={['*']}
                                    source={{ html: previewHTML }}
                                    style={{ flex: 1 }}
                                    scalesPageToFit
                                />
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </View>
    )
}

export default RichTextEditor

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.4)', // dim background
    },
    modalContent: {
        height: '85%',
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        padding: 16,
    },
})