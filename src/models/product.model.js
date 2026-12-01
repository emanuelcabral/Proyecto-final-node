import { db } from "../config/firebase.js";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

const COLLECTION_NAME = "products";
const productsCollection = collection(db, COLLECTION_NAME);

export class ProductModel {
  static async findAll() {
    const snapshot = await getDocs(productsCollection);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  static async findById(id) {
    const docRef = doc(db, COLLECTION_NAME, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return null;
    return { id: snapshot.id, ...snapshot.data() };
  }

  static async create(data) {
    const docRef = await addDoc(productsCollection, data);
    return { id: docRef.id, ...data };
  }

  static async deleteById(id) {
    const docRef = doc(db, COLLECTION_NAME, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) return false;
    await deleteDoc(docRef);
    return true;
  }
}