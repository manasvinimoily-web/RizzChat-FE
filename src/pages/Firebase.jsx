// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCDlG86X2HcCY3j4EgUR30Jj2ZSb2ljAlM",
  authDomain: "auth2109-9033f.firebaseapp.com",
  projectId: "auth2109-9033f",
  storageBucket: "auth2109-9033f.firebasestorage.app",
  messagingSenderId: "1079197533122",
  appId: "1:1079197533122:web:2e8329603d510bd351cc5b",
  measurementId: "G-1J3YP6BB7H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;

