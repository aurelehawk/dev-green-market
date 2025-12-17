'use server';
import { db } from '@/services/firebase';
import { collection, getDocs, addDoc } from 'firebase/firestore';

const collectionNames = ['users', 'categories', 'products', 'transactions', 'settings'];

export async function createCollections() {
  console.log('Checking and creating collections...');

  for (const name of collectionNames) {
    try {
      const collectionRef = collection(db, name);
      const snapshot = await getDocs(collectionRef);
      if (snapshot.empty) {
        // Add a placeholder document to create the collection
        await addDoc(collectionRef, { _placeholder: true });
        console.log(`Collection '${name}' created.`);
      } else {
        console.log(`Collection '${name}' already exists.`);
      }
    } catch (error) {
      console.error(`Error creating collection '${name}':`, error);
    }
  }
}
