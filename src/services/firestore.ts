import { db } from './firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';

export async function getCollectionData<T>(collectionName: string): Promise<T[]> {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  const data: T[] = [];
  snapshot.forEach(doc => {
    // We are creating a client-side UID that matches the doc ID
    // This is useful for client-side operations and keying
    data.push({ ...doc.data() as T, uid: doc.id });
  });
  return data;
}

export async function getDocumentData<T>(collectionName: string, documentId: string): Promise<T | null> {
  const docRef = doc(db, collectionName, documentId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { ...docSnap.data() as T, uid: docSnap.id };
  } else {
    return null;
  }
}
