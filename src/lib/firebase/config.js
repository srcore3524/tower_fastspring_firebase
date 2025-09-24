import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getRemoteConfig, fetchAndActivate, getValue } from 'firebase/remote-config';

// Firebase config
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Firebase app init
let app;
let db;

if (typeof window !== 'undefined') {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}
export const initRemoteConfig = async () => {
  try {
    const remoteConfig = getRemoteConfig(app);
    console.log(remoteConfig);
    
    remoteConfig.settings.minimumFetchIntervalMillis = 3600000; 
    
    await fetchAndActivate(remoteConfig);
    return remoteConfig;
  } catch (error) {
    console.error('Error initializing Remote Config:', error);
    throw error;
  }
};

export const getRemoteConfigValue = async (key, defaultValue) => {
  try {
    const remoteConfig = await initRemoteConfig();
    const value = getValue(remoteConfig, key);
     return JSON.parse(value.asString()) || defaultValue;
     
  } catch (error) {
    console.error(`Error getting Remote Config value for key ${key}:`, error);
    return defaultValue;
  }
};
export { db };