import { collection, addDoc, deleteDoc, doc, onSnapshot, serverTimestamp, query, orderBy } from "firebase/firestore";
import { firestore } from "../firebase/Config";

const itemsQuery = query(
  collection(firestore, "shoppingList"),
  orderBy("created", "desc")
);

const itemsRef = collection(firestore, "shoppingList");

export const subscribeItems = (setItems: any) => {
  return onSnapshot(itemsQuery, (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setItems(data);
  });
};

export const addItem = async (name: string) => {
    await addDoc(itemsRef, { 
        name,
        created: serverTimestamp()
    });
  };
  
export const deleteItem = async (id: string) => {
    await deleteDoc(doc(firestore, "shoppingList", id));
  };