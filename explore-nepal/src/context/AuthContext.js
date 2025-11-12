import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    const checkAuthStatus = () => {
      // Check for guest access first
      const guestAccess = localStorage.getItem('guestAccess');
      
      if (guestAccess === 'true') {
        console.log('Guest access detected');
        const guestUser = {
          uid: 'guest-user-' + Date.now(),
          email: 'guest@explorenepal.com',
          displayName: 'Guest Explorer',
          isGuest: true,
          photoURL: null
        };
        setCurrentUser(guestUser);
        setIsGuest(true);
        setLoading(false);
        return;
      }

      // If no guest access, check Firebase auth
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        console.log('Firebase auth state changed:', user);
        if (user) {
          setCurrentUser(user);
          setIsGuest(false);
          // Clear guest access if user properly logs in
          localStorage.removeItem('guestAccess');
        } else {
          setCurrentUser(null);
          setIsGuest(false);
        }
        setLoading(false);
      });

      return unsubscribe;
    };

    checkAuthStatus();
  }, []);

  const loginAsGuest = () => {
    console.log('Logging in as guest');
    localStorage.setItem('guestAccess', 'true');
    const guestUser = {
      uid: 'guest-user-' + Date.now(),
      email: 'guest@explorenepal.com',
      displayName: 'Guest Explorer',
      isGuest: true,
      photoURL: null
    };
    setCurrentUser(guestUser);
    setIsGuest(true);
  };

  const logout = async () => {
    if (isGuest) {
      // Clear guest access
      localStorage.removeItem('guestAccess');
      setCurrentUser(null);
      setIsGuest(false);
    } else {
      // Firebase logout
      try {
        await auth.signOut();
        setCurrentUser(null);
        setIsGuest(false);
      } catch (error) {
        console.error('Error signing out:', error);
      }
    }
  };

  const value = {
    currentUser,
    isGuest,
    loginAsGuest,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}