// src/services/api.ts
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const api = axios.create({
  baseURL: 'https://simple-api-ngvw.onrender.com', 
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@token_jwt');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;