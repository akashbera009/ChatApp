import React, { useState } from "react"
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  NativeModules,
  FlatList
} from "react-native"
import { KeyboardAvoidingView, Platform } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

const { KeyboardManager } = NativeModules
export default function KeyboardPlayground() {
  const { top, bottom } = useSafeAreaInsets()

  const [mode, setMode] = useState("None")

  const setResize = () => {
    KeyboardManager.setAdjustResize()
    setMode("adjustResize")
  }

  const setPan = () => {
    KeyboardManager.setAdjustPan()
    setMode("adjustPan")
  }

  const setNothing = () => {
    KeyboardManager.setAdjustNothing()
    setMode("adjustNothing")
  }

  const data = Array.from({ length: 20 }).map((_, i) => `Message ${i}`)

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Keyboard Mode: {mode}</Text>

        <View style={styles.buttons}>
          <Button title="Resize" onPress={setResize} />
          <Button title="Pan" onPress={setPan} />
          <Button title="Nothing" onPress={setNothing} />
        </View>
      </View>

      {/* SCROLL CONTENT */}
      <FlatList
        style={{ flex: 1 }}
        data={data}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.list}
        renderItem={({ item, index }) => (
          <View style={styles.message}>
            <TextInput
              placeholder={`${index} Type message...`}
              placeholderTextColor={'#000000'}
              style={styles.input}
            />
            <Text>{item}</Text>
          </View>
        )}
      />

      {/* BOTTOM INPUT BAR */}
      <View style={styles.inputBar}>
        <TextInput
          placeholder="Type message..."
          style={styles.input}
        />
      </View>

    </View>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1
  },

  header: {
    padding: 20,
    backgroundColor: "#eee"
  },

  title: {
    fontSize: 18,
    marginBottom: 10
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  list: {
    padding: 20
  },

  message: {
    padding: 15,
    backgroundColor: "#f2f2f2",
    marginBottom: 10,
    borderRadius: 8
  },

  inputBar: {
    borderTopWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    backgroundColor: "white"
  },

  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 8,
    padding: 10
  }
})