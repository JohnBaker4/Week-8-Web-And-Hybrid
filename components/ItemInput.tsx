import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { addItem } from "../services/FireBaseService";

export default function ItemInput() {

  const [text, setText] = useState("");

  const handleAdd = async () => {
    if (!text) return;

    await addItem(text);
    setText("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Add item..."
        placeholderTextColor="#9ea0ff"
        value={text}
        onChangeText={setText}
      />

      <Pressable onPress={handleAdd}>
        <Text style={styles.buttonContainer}>Add</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    color: "#9ea0ff"
  },

  buttonContainer: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#9ea0ff",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#9ea0ff",
    borderRadius: 16,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    borderColor: "#9ea0ff",
    textAlign: "center",
    color: "#9ea0ff"
  }
});