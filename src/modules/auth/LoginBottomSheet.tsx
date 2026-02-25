import BottomSheet, { BottomSheetView} from '@gorhom/bottom-sheet';
import React, { useCallback} from 'react';
import { View, TouchableOpacity, Text, StyleSheet, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import EmailPasswordInput from './EmailPasswordInput';

type AuthModalScreenProps = {
    handleCloseModal: () => void;
    isSiginIn: boolean;
    isLoading: boolean;
    authBottomSheetRef: React.RefObject<BottomSheet | null>;
    setIsSignIn: (a: boolean) => void;
    onSubmitEmailPassword: (email: string, password: string) => void
    onSubmitEmailPasswordSignIn: (email: string, password: string) => void
};


const LoginBottomSheet = ({ handleCloseModal, isSiginIn, isLoading, authBottomSheetRef , setIsSignIn, onSubmitEmailPassword, onSubmitEmailPasswordSignIn }: AuthModalScreenProps) => {
    const handleSheetChanges = useCallback((idx: number) => {
        if (idx === -1) {
            handleCloseModal?.()
        }
    }, [handleCloseModal])
    const handleSheetClose = useCallback(async () => {
        await authBottomSheetRef?.current?.close()
        setTimeout(() => {
            handleCloseModal?.()
        }, 300);
    }, [handleCloseModal])
    return (
        <>
            <View style={StyleSheet.absoluteFill}>
                <Pressable style={styles.overlay} onPress={handleSheetClose} />
            </View>
            <BottomSheet
                ref={authBottomSheetRef}
                onChange={handleSheetChanges}
                enablePanDownToClose={true}
                keyboardBehavior="interactive"
                keyboardBlurBehavior="restore"
                android_keyboardInputMode="adjustResize"
                backgroundStyle={{ borderRadius: 20 }}
            >
                <BottomSheetView
                    style={[styles.contentContainer]}
                >
                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        style={{
                            backgroundColor: '#fefefef3', marginHorizontal: 16, borderRadius: 8, marginTop: 20,
                            width: '90%', justifyContent: 'center', alignItems: 'center',
                            paddingBottom: 30
                        }}>
                        <Text style={{ fontWeight: 'bold', color: '#00af97' , fontSize : 20 }}>{isSiginIn ? 'Sign Up' : 'Sign In'}</Text>
                        {isSiginIn ?
                            <EmailPasswordInput
                                onSubmit={onSubmitEmailPassword}
                                buttonText={isSiginIn ? 'Sign Up' : 'Sign In'}
                                isLaoding={isLoading}
                            />
                            :
                            <EmailPasswordInput
                                onSubmit={onSubmitEmailPasswordSignIn}
                                buttonText={isSiginIn ? 'Sign Up' : 'Sign In'}
                                isLaoding={isLoading}
                            />
                        }
                        <TouchableOpacity activeOpacity={0.8}
                            onPress={() => setIsSignIn(!isSiginIn)}>
                            <Text style={[styles.text, { color: '#0180cf' }]}>{isSiginIn ? 'dont have account ? sign Up' : 'have account ? Login'} </Text>
                        </TouchableOpacity>
                    </KeyboardAvoidingView>
                </BottomSheetView>
            </BottomSheet>
        </>
    )
}
export default LoginBottomSheet;


const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFill,
        backgroundColor: '#000000c6',
    },
    contentContainer: {
        flex: 1,
        alignItems: 'center',

    },
    text: {
        fontSize: 16,
        fontWeight: "500",
        color: "#3C4043",
    },
})