// firebase.js
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyAFxNUC360X3RW7pvaHgIFfn1JNgQkoWSQ",
  authDomain: "eleva-c12b9.firebaseapp.com",
  projectId: "eleva-c12b9",
  storageBucket: "eleva-c12b9.firebasestorage.app",
  messagingSenderId: "1022003276075",
  appId: "1:1022003276075:web:4bc3ac7455eea35d897d6e",
  measurementId: "G-9MCJKCBNCL"
};

const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };
