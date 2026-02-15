import React, { createContext, useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import app from '../firebase/firebase.config';

export const AuthContext = createContext();

function AuthProvider({children}) {
  
    const auth = getAuth(app);

    const createUser = (email,password) => {
        return createUserWithEmailAndPassword(auth,email,password)
    }

    const signIn = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password)
    }

    const logoutUser = () => {
        return signOut(auth)
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth,(currentUser) => {
            setUser(currentUser)
            setLoading(false)
        })
        return () => {
            unsubscribe()
        }
    },[])

    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true)
    // console.log(user)

    const authData = {
        user,
        setUser,
        createUser,
        signIn,
        logoutUser,
        loading,
        setLoading
    };

  return <AuthContext value={authData}>{children}</AuthContext>
}

export default AuthProvider