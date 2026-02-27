// App.js

import React from 'react';
import { Text, View } from 'react-native';
import { AppleButton } from '@invertase/react-native-apple-authentication';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import { AppleAuthProvider, getAuth, signInWithCredential } from '@react-native-firebase/auth';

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
    console.log(' identityToken, nonce' ,  identityToken, nonce);
    
    // Sign the user in with the credential
    return signInWithCredential(getAuth(), appleCredential);
}

export default function AppleLoginButton() {
    return (
        <View>
            <AppleButton
                buttonStyle={AppleButton.Style.BLACK}
                buttonType={AppleButton.Type.SIGN_IN}
                style={{
                    width: 160, // You must specify a width
                    height: 45, // You must specify a height
                }}
                onPress={() => onAppleButtonPress()}
            />
        </View>
    );
}