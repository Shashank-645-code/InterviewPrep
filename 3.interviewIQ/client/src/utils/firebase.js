
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
 authDomain: "fir-3bfe2.firebaseapp.com",
projectId: "fir-3bfe2",
storageBucket: "fir-3bfe2.firebasestorage.app",
messagingSenderId: "765574736838",
appId: "1:765574736838:web:eec3a0f17c8377ca79e0c7"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}