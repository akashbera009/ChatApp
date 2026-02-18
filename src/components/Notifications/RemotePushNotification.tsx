import React from 'react';
import { View, Button, Alert, TouchableOpacity, Text } from 'react-native';

export default function RemotePushNotification() {

  const sendPushFromBackend = async () => {
    try {
      const response = await fetch(
        "http://192.168.29.41:3000/send-notify"
      );

      const data = await response.json();

      console.log("Backend response:", data);
      Alert.alert("Success", "Notification sent!");
    } catch (error) {
      console.log("Error:", error);
      Alert.alert("Error", "Could not send notification");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <TouchableOpacity
        style={{ height: 50, width: '100%', backgroundColor: '#33d121', justifyContent: 'center', alignItems: 'center', borderRadius: 20 }}
        onPress={sendPushFromBackend}>
        <Text style={{ color: '#ffffff', fontSize: 18 }}>Send Push Notification (firebase)</Text>
      </TouchableOpacity>
    </View>
  );
}
