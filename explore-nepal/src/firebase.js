import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  FacebookAuthProvider, 
  TwitterAuthProvider, 
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCajAPi5c6ZmdOJgZAGAiGeaquGHzMscIk",
  authDomain: "weather-dashboard-2abf4.firebaseapp.com",
  projectId: "weather-dashboard-2abf4",
  storageBucket: "weather-dashboard-2abf4.firebasestorage.app",
  messagingSenderId: "1006734213219",
  appId: "1:1006734213219:web:e333bfc5bee134d56af856",
  measurementId: "G-CXEL23G8GQ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export const facebookProvider = new FacebookAuthProvider();
export const twitterProvider = new TwitterAuthProvider();

// Admin credentials
export const ADMIN_CREDENTIALS = {
  email: "sahzad@explorenepal.com",
  password: "Sahzad@123"
};

// Custom admin login
export const adminLogin = async (email, password) => {
  try {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      // For demo purposes, we'll create a mock admin user
      const adminUser = {
        uid: 'admin-user-123',
        email: ADMIN_CREDENTIALS.email,
        displayName: 'Admin Sahzad',
        isAdmin: true
      };
      return adminUser;
    }
    throw new Error('Invalid admin credentials');
  } catch (error) {
    throw error;
  }
};

// Regular user login with email/password
export const emailLogin = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Save user data to Firestore
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || email.split('@')[0],
      photoURL: user.photoURL,
      isAdmin: false,
      lastLogin: new Date(),
    }, { merge: true });
    
    return user;
  } catch (error) {
    throw error;
  }
};

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      isAdmin: false,
      lastLogin: new Date(),
    }, { merge: true });
    
    return user;
  } catch (error) {
    console.error("Error signing in with Google", error);
    throw error;
  }
};

export const logoutUser = () => {
  return signOut(auth);
};