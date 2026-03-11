import { useEffect, useState } from "react";
import { FlatList, Text, Pressable, StyleSheet } from "react-native";
import { subscribeItems, deleteItem } from "../services/FireBaseService";

export default function ItemList() {

  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeItems(setItems);
    return unsubscribe;
  }, []);

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => deleteItem(item.id)}>
          <Text style={styles.text}>
            {item.name}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
    text: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#9ea0ff"
      },
    });