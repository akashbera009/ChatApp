import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Image,
} from "react-native";


const GoogleLoginButton = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <View style={{ height: 100, backgroundColor: '#0c7263', flexDirection: 'row'  , alignItems : 'center', paddingTop :20 }}>
        <TouchableOpacity onPress={() => navigation.pop()}>
          <Text style={{ fontSize: 16, marginLeft: 20, fontWeight: 900 }}>
            🔙
          </Text>
        </TouchableOpacity>
        <Text style={{ color: '#ffffff', fontSize: 20, marginVertical: 'auto', marginLeft: 5, fontWeight: 900 }}
        >Auth
        </Text>
      </View>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <TouchableOpacity style={styles.button} activeOpacity={0.8}>
          <Image
            source={{
              uri: "https://developers.google.com/identity/images/g-logo.png",
            }}
            style={styles.logo}
          />
          <Text style={styles.text}>Continue with Google</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default GoogleLoginButton;

const styles = StyleSheet.create({
  container: {
    flex: 1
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
