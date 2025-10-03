import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore/lite";
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyBfUb08Ff5PVu_-wl5M-EKkhHqMr6U2Ums",
  authDomain: "fir-5a3af.firebaseapp.com",
  projectId: "fir-5a3af",
  storageBucket: "fir-5a3af.firebasestorage.app",
  messagingSenderId: "103049470695",
  appId: "1:103049470695:web:9a21fa1979c44b678db842",
  measurementId: "G-XXRK5K8EGG"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name,email,password)=>{
   try {
    const res = await createUserWithEmailAndPassword(auth,email,password);
    const user = res.user;
    await addDoc(collection(db,"user"),{
      uid:user.uid,
      name,
      authProvider:"local",
      email,
    })
    toast.success("Signup successful!");  
    await signOut(auth); 
   } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
   }
}

const login = async (email,password)=>{
   try {
   await signInWithEmailAndPassword(auth,email,password);
    toast.success("Login successful!");
   } catch (error) {
    console.log(error);
    toast.error(error.code.split('/')[1].split('-').join(" "));
    
   }
}

const logout = async () => {
  try {
    await signOut(auth);
    console.log("User signed out successfully");
  } catch (error) {
    console.error("Logout error:", error);
    alert("Error signing out: " + error.message);
  }
};


export {auth,db,login,signup,logout};