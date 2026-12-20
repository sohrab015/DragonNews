import React, { useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, getAuth, GithubAuthProvider, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import app from '../component/SocialLogin/firebase.init';
import { AuthContext } from './AuthContext';

const auth = getAuth(app)

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const createUser = (email, pass) => {
        return createUserWithEmailAndPassword(auth, email, pass)
    } 

    const logIn = (email, pass) => {
        return signInWithEmailAndPassword(auth, email, pass)
    } 

    const googleLogIn = () => {
        return signInWithPopup(auth, new GoogleAuthProvider())
    }

    const githubLogIn = () => {
        return signInWithPopup(auth, new GithubAuthProvider())
    }

    const updateUser = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData)
    }

    const logOut = () => {
        return signOut(auth)
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setLoading(false)
        })
        return () => {
            unSubscribe();
        }
    },[])

    const authData = {
        user,
        setUser,
        loading,
        createUser,
        logIn,
        googleLogIn,
        githubLogIn,
        logOut,
        updateUser,
    }

    return <AuthContext value={authData}>{children}</AuthContext>;
};

export default AuthProvider;