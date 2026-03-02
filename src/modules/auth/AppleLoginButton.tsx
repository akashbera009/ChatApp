import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AppleButton } from '@invertase/react-native-apple-authentication';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import { AppleAuthProvider, getAuth, signInWithCredential } from '@react-native-firebase/auth';
import { screenWidth } from '../../utils/dimensions';

async function onAppleButtonPress() {
    // performs login request
    const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        // Note: it appears putting FULL_NAME first is important, see issue #293
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
    });
    console.log('appleAuthRequestResponse', appleAuthRequestResponse);

    // Ensure Apple returned a user identityToken
    if (!appleAuthRequestResponse.identityToken) {
        throw new Error('Apple Sign-In failed - no identify token returned');
    }
    // Create a Firebase credential from the response
    const { identityToken, nonce } = appleAuthRequestResponse;
    const appleCredential = AppleAuthProvider.credential(identityToken, nonce);
    console.log(' identityToken, nonce', identityToken, nonce);

    // Sign the user in with the credential
    return signInWithCredential(getAuth(), appleCredential);
}
const width = screenWidth - 2*20
export default function AppleLoginButton() {
    return (
        <View style={styles.button}>
            <AppleButton
                buttonStyle={AppleButton.Style.WHITE}
                buttonType={AppleButton.Type.SIGN_IN}
                style={{
                    width:  width, // You must specify a width
                    height: 45, // You must specify a height
                }}
                onPress={() => onAppleButtonPress()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    paddingVertical: 4,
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
})