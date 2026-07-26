console.log("firebase.js loaded");

const firebaseConfig = {
  apiKey: "AIzaSyDgHo-MjseVnVKEhT76CBpfFL9ohGkedM8",
  authDomain: "citizenreporter-fa0a3.firebaseapp.com",
  projectId: "citizenreporter-fa0a3",
  storageBucket: "citizenreporter-fa0a3.firebasestorage.app",
  messagingSenderId: "434092607114",
  appId: "1:434092607114:web:ac8ef1a79080fd1bc28f73",
  measurementId: "G-D63GWBXVEL"
};

// Initialize Firebase

if(!firebase.apps.length){
    firebase.initializeApp(firebaseConfig);
    console.log("Firebase initialized");
   
}



// Firebase services
const auth = firebase.auth();
const db = firebase.firestore();
// const storage = firebase.storage();



 console.log("Firebase Connected");