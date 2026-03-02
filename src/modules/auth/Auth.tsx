import React, { useEffect, useRef, useState } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";
import { RootStackParamList } from "../../utils/types";
// google sigin 
import {
  getAuth, onAuthStateChanged, signInAnonymously,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  FirebaseAuthTypes
} from '@react-native-firebase/auth';
import EmailPasswordInput from "./EmailPasswordInput";
import { GoogleSiginComponent } from "./GoogleSiginComponent";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Portal } from "@gorhom/portal";
import LoginBottomSheet from "./LoginBottomSheet";
import BottomSheet from "@gorhom/bottom-sheet";
import Index from "../analyticsExp/Index";
import AppleLoginButton from "./AppleLoginButton";
import FacebookSigninButton from "./FacebookSigninButton";
import AuthStatus from "./AuthStatus";
import LoginMethodsBottomSheet from "./LoginMethodsBottomSheet";
type AuthScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList>
}
const Auth = ({ navigation }: AuthScreenProps) => {
  const [isSiginIn, setIsSignIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [anynomousLoading, setAnyNomousLoading] = useState<boolean>(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoginMethodsOpen, setIsLoginMethodsOpen] = useState(false)

  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User>();
  const authBottomSheetRef = useRef<BottomSheet>(null);

  function handleAuthStateChanged(user: any) {
    setUser(user);
    console.log('user is ', user);

    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber;
  }, [user]);

  if (initializing) return null;

  const signInAnonymouslyFunction = async () => {
    setAnyNomousLoading(true)
    signInAnonymously(getAuth())
      .then(() => {
        console.log('User signed in anonymously');
      })
      .catch(error => {
        if (error.code === 'auth/operation-not-allowed') {
          console.log('Enable anonymous in your firebase console.');
        }
        console.error(error);
      }).finally(() => {
        setAnyNomousLoading(false)
      })
  }


  const onSubmitEmailPassword = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      await createUserWithEmailAndPassword(getAuth(), email, password);
      console.log('User created with email and password');
    } catch (error: any) {
      if (error?.code === 'auth/email-already-in-use') {
        // If the email is already in use, try signing in instead
        try {
          await signInWithEmailAndPassword(getAuth(), email, password);
          console.log('User signed in with email and password');
        } catch (signInError) {
          console.error('Error signing in:', signInError);
        }
      } else {
        console.error('Error creating user:', error);
      }
    } finally {
      setIsLoading(false)
    }
  }
  const onSubmitEmailPasswordSignIn = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      await signInWithEmailAndPassword(getAuth(), email, password)
      console.log('User signed in with email and password');
    } catch (error) {
      console.error('Error creating user:', error);
    } finally {
      setIsLoading(false)
    }
  }

  const singOutFunction = async () => {
    setIsLoading(true)
    try {
      await getAuth().signOut();
      console.log('User signed out');
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setIsLoading(false)
    }
  }

  const closeAuthModal = () => {
    setIsModalOpen(false)
  }
  const closeLoginMethodsBottomSheet = () => {
    setIsLoginMethodsOpen(false)
  }
  return (
    <View style={styles.container}>
      {/* <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} */}
      {/* <Index /> */}
      <ImageBackground
        source={{ uri: 'https://imgs.search.brave.com/sN3vieww4Xgsb01rnSNp17kakQeHm5dCcrgnLeQiXus/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDcv/MjE1LzYzNi9zbWFs/bC9tb2Rlcm4tYWJz/dHJhY3QtZGFyay1i/YWNrZ3JvdW5kLXdp/dGgtZ29sZC1saW5l/LWNvbXBvc2l0aW9u/LXZlY3Rvci5qcGc' }}
        style={{ flex: 1 }}
      >
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          {user &&
            <AuthStatus user={user} singOutFunction={singOutFunction} />
          }
          <TouchableOpacity activeOpacity={0.8}
            style={styles.button}
            onPress={() => setIsModalOpen(prev => !prev)}>
            <Text style={[styles.text, { color: '#0180cf' }]}>
              {isModalOpen ? 'Close' : 'Login using email pass'}
            </Text>
          </TouchableOpacity>

          {/* login methods */}
          <TouchableOpacity activeOpacity={0.8}
            style={styles.button}
            onPress={() => setIsLoginMethodsOpen(prev => !prev)}>
            <Text style={[styles.text, { color: '#0180cf' }]}>
              {isLoginMethodsOpen ? 'close sheet' : 'Open login methids '}
            </Text>
          </TouchableOpacity>

          <Portal hostName="safe">
            {isModalOpen &&
              <LoginBottomSheet
                handleCloseModal={closeAuthModal}
                setIsSignIn={setIsSignIn}
                isSiginIn={isSiginIn}
                isLoading={isLoading}
                authBottomSheetRef={authBottomSheetRef}
                onSubmitEmailPassword={onSubmitEmailPassword}
                onSubmitEmailPasswordSignIn={onSubmitEmailPasswordSignIn}
              />
            }
          </Portal>
        </View>
        {/* </KeyboardAvoidingView> */}

        <Portal hostName="safe">
          {isLoginMethodsOpen && (
            <LoginMethodsBottomSheet
              anynomousLoading={anynomousLoading}
              signInAnonymouslyFunction={signInAnonymouslyFunction}
              onClose={closeLoginMethodsBottomSheet}
            />
          )}
        </Portal>
      </ImageBackground>
    </View>
  );
};

export default Auth;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    marginBottom : 10 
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
