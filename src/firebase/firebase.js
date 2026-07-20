import { initializeApp } from "firebase/app";

import {
    getAuth
} from "firebase/auth";

import {
    getDatabase
} from "firebase/database";

import {
    getFirestore
} from "firebase/firestore";

import {
    getAnalytics
} from "firebase/analytics";



// Your web app's Firebase configuration

const firebaseConfig = {

    apiKey: "AIzaSyAftDfW_eh6Nv8VuTrG-Kkn_4glghp3FBM",

    authDomain: "pathpilotai-e23dd.firebaseapp.com",

    databaseURL: "https://pathpilotai-e23dd-default-rtdb.asia-southeast1.firebasedatabase.app",

    projectId: "pathpilotai-e23dd",

    storageBucket: "pathpilotai-e23dd.firebasestorage.app",

    messagingSenderId: "197582369387",

    appId: "1:197582369387:web:07d1145d913e145e4ef72e",

    measurementId: "G-9YWHNWMQP2"

};



// Initialize Firebase

const app = initializeApp(firebaseConfig);



const analytics = getAnalytics(app);



// Authentication

export const auth = getAuth(app);



// Firestore

export const db = getFirestore(app);



// Realtime Database

export const database = getDatabase(app);