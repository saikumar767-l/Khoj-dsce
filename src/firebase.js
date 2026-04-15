import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDagheK2XhuINmu35Gplp5K-BrfFLmzqAc",
  authDomain: "khoj-dsce.firebaseapp.com",
  projectId: "khoj-dsce",
  storageBucket: "khoj-dsce.firebasestorage.app",
  messagingSenderId: "675118867717",
  appId: "1:675118867717:web:4dd1441df1e21e4748436c"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export default app;