'use server';
import { auth, db } from '@/services/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const adminEmail = 'admin@green-market.com';
const adminPassword = 'Admin@123';

export async function createAdminUser() {
  console.log('Checking for admin user...');
  
  // This is a simplified check. In a real node script environment, 
  // you'd use the Firebase Admin SDK to look up users by email.
  // Since we are in a client-like environment, we will check firestore.
  
  try {
    // A more robust check would query the 'users' collection for the admin email.
    // For this script, we'll assume if we can't create it, it exists.
    const userCredential = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
    const user = userCredential.user;
    console.log('Admin user created with UID:', user.uid);

    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: adminEmail,
      username: 'Admin',
      role: 'admin',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    console.log('Admin user data saved to Firestore.');

  } catch (error: any) {
    if (error.code === 'auth/email-already-in-use') {
      console.log('Admin user already exists.');
    } else {
      console.error('Error creating admin user:', error);
    }
  }
}
