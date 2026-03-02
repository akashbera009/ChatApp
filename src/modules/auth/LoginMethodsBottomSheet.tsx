import React, { useRef } from "react";
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    View,
    Image,
    ActivityIndicator,
    Pressable,
} from "react-native";
import { GoogleSiginComponent } from "./GoogleSiginComponent";
import AppleLoginButton from "./AppleLoginButton";
import FacebookSigninButton from "./FacebookSigninButton";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { vh } from "../../utils/dimensions";

type LoginMethodsBottomSheetPropTypes = {
    anynomousLoading: boolean;
    signInAnonymouslyFunction: () => void
    onClose: () => void
}
export default function LoginMethodsBottomSheet({ anynomousLoading, signInAnonymouslyFunction, onClose }: LoginMethodsBottomSheetPropTypes) {
    const loginBottomSheetRef = useRef<BottomSheet>(null)
    const handleSheetChanges = (idx: number) => {
        if (idx === -1) {
            loginBottomSheetRef?.current?.close()
            setTimeout(() => {
                onClose?.()
            }, 300);
        }
    }
    return (
        <>
            <View style={StyleSheet.absoluteFill}>
                <Pressable style={styles.overlay} onPress={() => handleSheetChanges(-1)} />
            </View>

            <BottomSheet
                ref={loginBottomSheetRef}
                onChange={handleSheetChanges}
                enablePanDownToClose={true}
                backgroundStyle={{ borderRadius: 20, marginBottom: 100 }}
            >
                <BottomSheetView
                    style={{ justifyContent: 'center', alignItems: 'center' , paddingBottom : vh(50) , paddingTop : vh(20) }}>
                    <GoogleSiginComponent />
                    <AppleLoginButton />
                    <FacebookSigninButton />
                    <TouchableOpacity style={styles.button} activeOpacity={0.8}
                        onPress={signInAnonymouslyFunction}>
                        {!anynomousLoading ?
                            <>
                                <Image
                                    source={{
                                        uri: "https://imgs.search.brave.com/KCEO3OoyvAdnmKK0FHN3gP18tpvwgkDTpKFw8-7hD8Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzF6VEUwdTJpWEwu/anBn",
                                    }}
                                    style={styles.logo}
                                />
                                <Text style={styles.text}>signin Anonymous</Text>
                            </>
                            : <ActivityIndicator />
                        }
                    </TouchableOpacity>
                </BottomSheetView>
            </BottomSheet>
        </>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    overlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: '#0000007a',
    },
    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        width: "90%",
        borderWidth: 1,
        borderColor: "#DADCE0",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    logo: {
        width: 20,
        height: 20,
        marginRight: 12,
    },
    text: {
        fontSize: 16,
        fontWeight: "500",
        color: "#3C4043",
    },
});
