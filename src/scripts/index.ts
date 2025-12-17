import { config } from 'dotenv';
config(); // Load environment variables

import { createCollections } from './collections';
import { createAdminUser } from './admin';
import { seedData } from './data';
import { auth } from '@/services/firebase';

async function main() {
  console.log('Running Firebase seed script...');
  
  // The Firebase Auth emulator or live service needs a moment to initialize.
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  await createCollections();
  await createAdminUser();
  await seedData();
  
  console.log('Seed script finished.');

  // The script will hang without this, due to active firebase connections.
  auth.signOut();
  process.exit(0);
}

main().catch(error => {
  console.error('An error occurred in the seed script:', error);
  process.exit(1);
});
