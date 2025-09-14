// Using v9+ modular SDK syntax
// FIX: Changed to a namespace import to resolve potential module resolution issues.
import * as firebaseApp from "firebase/app";
import * as firestore from "firebase/firestore";

// Your web app's Firebase configuration
// IMPORTANT: Replace these placeholder values with your own Firebase project's configuration
// Go to your Firebase project settings > General > Your apps > Firebase SDK snippet > Config
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: "finance-management-34286.firebaseapp.com",
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: "finance-management-34286.appspot.com",
  messagingSenderId: "231226585615",
  appId: "1:231226585615:web:7b5eed14c22c08de00e97a",
  measurementId: "G-QL8SGJN0K2"
};

/**
 * Checks if the Firebase configuration has been updated from its placeholder values.
 * @returns {boolean} True if the config seems to be set, false otherwise.
 */
export const isFirebaseConfigured = (): boolean => {
  return (
    firebaseConfig.apiKey !== undefined &&
    firebaseConfig.projectId !== undefined
  );
};


// Initialize Firebase App
// FIX: Use the imported namespace to call initializeApp.
const app = firebaseApp.initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = firestore.getFirestore(app);


// Export the initialized services.
export default db;