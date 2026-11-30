// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"
import {getFirestore} from 'firebase/firestore'
import {getAuth} from 'firebase/auth'
import {getStorage} from 'firebase/storage'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJ4FPy9WUtdOFSDaNPthu4EjtMkAJXoHs",
  authDomain: "project1-d4919.firebaseapp.com",
  projectId: "project1-d4919",
  storageBucket: "project1-d4919.firebasestorage.app",
  messagingSenderId: "625614552265",
  appId: "1:625614552265:web:4c24f0d503228f532ba118"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)
export const auth = getAuth(app)
export const storage = getStorage(app)