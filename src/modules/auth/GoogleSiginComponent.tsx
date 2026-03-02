
import auth, { getAuth, GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';


export const GoogleSiginComponent = () => {
    async function onGoogleButtonPress() {
        try {
            await GoogleSignin.hasPlayServices();

            const userInfo = await GoogleSignin.signIn();
            console.log('FULL USER INFO:', userInfo);

            const authInstance = getAuth();
            const tokens = await GoogleSignin.getTokens();
            console.log('TOKENS:', tokens);

            // Create Firebase credential
            const googleCredential = GoogleAuthProvider.credential(tokens?.idToken);
            console.log('googleCredential  ', googleCredential);

            // Sign in to Firebase
            return signInWithCredential(authInstance, googleCredential);
        } catch (error) {
             throw new Error('auth error ');
            return null 
        }
    }
    return (
        <TouchableOpacity style={styles.button} activeOpacity={0.8}
            onPress={onGoogleButtonPress}>
            <Image
                source={{
                    uri: "https://developers.google.com/identity/images/g-logo.png",
                }}
                style={styles.logo}
            />
            <Text style={styles.text}>Continue with Google</Text>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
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
