
import React from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { FacebookAuthProvider, getAuth, signInWithCredential } from '@react-native-firebase/auth';

import { LoginManager, AccessToken, AuthenticationToken } from 'react-native-fbsdk-next';

// import { sha256 } from 'react-native-sha256';
import SHA256 from "crypto-js/sha256";

export default function FacebookSigninButton() {

    const facebookLogin = async () => {
        LoginManager.logOut()
        if (Platform.OS === 'ios') {

           const nonce = Math.random().toString(36).substring(2);
            const nonceSha256 = await SHA256(nonce).toString();
            const result = await LoginManager.logInWithPermissions(
                ['public_profile', 'email'],
                'limited',
                nonceSha256,
            );

            if (result.isCancelled) {
                throw 'User cancelled the login process';
            }
            // Once signed in, get the users AuthenticationToken
            const data = await AuthenticationToken.getAuthenticationTokenIOS();

            if (!data) {
                throw 'Something went wrong obtaining authentication token';
            }

            // Create a Firebase credential with the AuthenticationToken
            // and the nonce (Firebase will validates the hash against the nonce)
            const facebookCredential = FacebookAuthProvider.credential(data.authenticationToken, nonce);

            // Sign-in the user with the credential
            return signInWithCredential(getAuth(), facebookCredential);

        } else {
            const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);
            console.log(result);
            if (result.isCancelled) {
                throw 'User cancelled the login process';
            }

            // Once signed in, get the users AccessToken
            const data = await AccessToken.getCurrentAccessToken();
            console.log('data', data);

            if (!data) {
                throw 'Something went wrong obtaining access token';
            }

            // Create a Firebase credential with the AccessToken
            const facebookCredential = FacebookAuthProvider.credential(data.accessToken);
            console.log('facebookCredential ', facebookCredential);

            // Sign-in the user with the credential
            return signInWithCredential(getAuth(), facebookCredential);
        }
    };
    return (
        <TouchableOpacity
            onPress={() =>
                facebookLogin()
            }
            style={styles.button}
        >
            <Image
                source={{ uri: 'https://imgs.search.brave.com/A3zbd7gzW9Y0D6oJxSW83MKoi0cK3c0QEJdmMSA0K2A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi9iL2I5LzIw/MjNfRmFjZWJvb2tf/aWNvbi5zdmcvMjUw/cHgtMjAyM19GYWNl/Ym9va19pY29uLnN2/Zy5wbmc' }}
                height={20} width={20}
                style={{ margin: 8 }}
            />
            <Text style={styles.text}>Sign in with Facebook</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    text: {
        fontSize: 16,
        fontWeight: "500",
        color: "#3C4043",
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
})