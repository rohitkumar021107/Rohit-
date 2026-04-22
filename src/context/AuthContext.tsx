import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  profile: any | null;
  loading: boolean;
  isStudent: boolean;
  isTeacher: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  isStudent: false,
  isTeacher: false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setProfile(userDoc.data());
        } else {
          setProfile(null); // Force role selection if profile missing
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const createProfile = async (role: 'student' | 'teacher') => {
    if (!user) return;
    const newProfile = {
      uid: user.uid,
      name: user.displayName,
      email: user.email,
      role,
      confidenceScore: role === 'student' ? 50 : 0,
      doubtsCount: 0,
      subjects: role === 'teacher' ? [] : undefined,
      rating: role === 'teacher' ? 5.0 : undefined
    };
    await setDoc(doc(db, 'users', user.uid), newProfile);
    setProfile(newProfile);
    return newProfile;
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      profile, 
      loading, 
      isStudent: profile?.role === 'student',
      isTeacher: profile?.role === 'teacher',
      createProfile
    } as any}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
