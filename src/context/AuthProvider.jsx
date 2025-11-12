import React, { useState, useEffect, useMemo, useCallback } from 'react'; // ✅ NEW: Import useMemo and useCallback
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { getUserData } from '../api/userService';
import { AuthContext } from './AuthContext';

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const userData = await getUserData(user.uid);
        setUserRole(userData?.role || 'student');
      } else {
        setUserRole(null);
      }
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);
  
  // ✅ NEW: Wrap all functions in useCallback
  const facultyLogin = useCallback((email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  }, []);

  const setupFacultyPassword = useCallback((email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  }, []);

  const sendFacultyPasswordReset = useCallback((email) => {
    return sendPasswordResetEmail(auth, email);
  }, []);
  
  const appSignOut = useCallback(() => {
    return signOut(auth);
  }, []);

  // ✅ NEW: Wrap the entire value object in useMemo
  // This is the main fix for the blinking
  const value = useMemo(() => ({
    currentUser,
    userRole,
    authLoading,
    facultyLogin,
    setupFacultyPassword,
    sendFacultyPasswordReset,
    appSignOut,
  }), [
    currentUser, 
    userRole, 
    authLoading, 
    facultyLogin, 
    setupFacultyPassword, 
    sendFacultyPasswordReset, 
    appSignOut
  ]);

  return (
    <AuthContext.Provider value={value}>
      {!authLoading && children}
    </AuthContext.Provider>
  );
};