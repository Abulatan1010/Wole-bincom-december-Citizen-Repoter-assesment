// ========================================
// FIREBASE CONFIGURATION
// ========================================

const firebaseConfig = {
    apiKey: "AIzaSyDgHo-MjseVnVKEhT76CBpfFL9ohGkedM8",
    authDomain: "citizenreporter-fa0a3.firebaseapp.com",
    projectId: "citizenreporter-fa0a3",
    storageBucket: "citizenreporter-fa0a3.firebasestorage.app",
    messagingSenderId: "434092607114",
    appId: "1:434092607114:web:ac8ef1a79080fd1bc28f73",
    measurementId: "G-D63GWBXVEL"
};


// ========================================
// INITIALIZE FIREBASE
// ========================================

if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
    console.log("Firebase initialized successfully.");
}


// ========================================
// FIREBASE SERVICES
// ========================================

const auth = firebase.auth();
const db = firebase.firestore();


// Firebase Storage
// Enable this because the report page supports
// uploading incident photos.

const storage = firebase.storage();


// ========================================
// CONNECTION CHECK
// ========================================

console.log("Firebase Connected");