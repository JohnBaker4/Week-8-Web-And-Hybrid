import { View, Text, StyleSheet } from "react-native";
import ItemInput from "./components/ItemInput";
import ItemList from "./components/ItemList";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping List</Text>
      <ItemInput />
      <ItemList />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    marginBottom: 40,
    backgroundColor: "#1e2c4e",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#9ea0ff",
    marginBottom: 20,
    textAlign: "center",
  }

});
