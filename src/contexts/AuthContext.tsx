// src/contexts/AuthContext.tsx
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

interface AuthContextData {
  signed: boolean;
  user: object | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<object | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStorageData() {
      const storagedToken = await AsyncStorage.getItem('@token_jwt');
      
      if (storagedToken) {
        api.defaults.headers.Authorization = `Bearer ${storagedToken}`;
        setUser({ token: storagedToken }); 
      }
      setLoading(false);
    }
    loadStorageData();
  }, []);

  async function signIn(email, password) {
    try {
      const response = await api.post('/login', { email, password });
      
      const { token } = response.data.jwt; 

      api.defaults.headers.Authorization = `Bearer ${token}`;
      await AsyncStorage.setItem('@token_jwt', token);
      
      setUser({ token }); 
    } catch (error) {
      throw error;
    }
  }

  async function signOut() {
    await AsyncStorage.removeItem('@token_jwt');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
};