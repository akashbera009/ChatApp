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
type AuthScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList>
}
const Auth = ({ navigation }: AuthScreenProps) => {
  const [isSiginIn, setIsSignIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [anynomousLoading, setAnyNomousLoading] = useState<boolean>(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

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
  return (
    <View style={styles.container}>
      {/* <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} */}
      <Index />
      <AppleLoginButton />
      <View
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ backgroundColor: '#097d7f', padding: 20, borderRadius: 10, marginBottom: 20, justifyContent: 'center', alignItems: 'center' }}>
          {user?.photoURL &&
            <Image source={{ uri: user?.photoURL }}
              style={styles.profilePic} />
          }
          <Text style={styles.statusText}> {user?.displayName ?? ''}</Text>
          <Text style={styles.statusText}>currentAuth Status : {user?.email ? 'Authenticated' : 'Not Authenticated'}</Text>
          <Text style={styles.currentUserText}>email:  {user?.email || '"none"'} </Text>
          <Text style={styles.currentUserText}>with uid : {user?.uid || '"No uid"'}</Text>
          <TouchableOpacity style={[{ justifyContent: 'center', alignItems: 'center', flexDirection: 'row', backgroundColor: '#f3f3f3', padding: 8, margin: 8, borderRadius: 5 }]} activeOpacity={0.8}
            onPress={singOutFunction}>
            <Image
              source={{
                uri: "https://imgs.search.brave.com/Ndiql-xB1-NjzAGZHTRGetvz_rzm-Hlke_zjWglpntM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/aWNvbnMtcG5nLmZs/YXRpY29uLmNvbS8x/MjgvMTI4Ni8xMjg2/OTA3LnBuZw",
              }}
              style={styles.logo}
            />
            <Text style={[styles.text, { color: '#fe0505aa' }]}>singOut </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity activeOpacity={0.8}
          style={styles.button}
          onPress={() => setIsModalOpen(prev => !prev)}>
          <Text style={[styles.text, { color: '#0180cf' }]}>
            {isModalOpen ? 'Close' : 'Login using email pass'}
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

      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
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

        <GoogleSiginComponent />
      </View>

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
  profilePic: {
    height: 50,
    width: 50,
    borderRadius: 50
  },
  statusText: {
    fontSize: 16,
    color: '#b8fca0',
    marginBottom: 10,
    fontWeight: 900
  },
  currentUserText: {
    fontSize: 14,
    color: '#ffffff',
  },
});
