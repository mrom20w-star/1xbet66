import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAnalytics,
  isSupported as isAnalyticsSupported,
  type Analytics,
} from 'firebase/analytics';
import { getDatabase, type Database } from 'firebase/database';

export const FIREBASE_RTDB_URL = 'https://admin-1930b-default-rtdb.europe-west1.firebasedatabase.app';
export const RTDB_ROOT_PATH = 'zk_platform';

export const firebaseConfig = {
  apiKey: 'AIzaSyCzGqH4OowC4kCnbkD0PNbiwHpy18ly4Lg',
  authDomain: 'admin-1930b.firebaseapp.com',
  databaseURL: FIREBASE_RTDB_URL,
  projectId: 'admin-1930b',
  storageBucket: 'admin-1930b.appspot.com',
  messagingSenderId: '963507923277',
  appId: '1:963507923277:web:79cf3746cc647d5f88ef04',
  measurementId: 'G-X5801Z311G',
} as const;

export const firebaseApp: FirebaseApp =
  getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const firebaseDb: Database = getDatabase(firebaseApp);

let analyticsPromise: Promise<Analytics | null> | null = null;

export function initFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!analyticsPromise) {
    analyticsPromise = isAnalyticsSupported()
      .then((supported) => (supported ? getAnalytics(firebaseApp) : null))
      .catch(() => null);
  }
  return analyticsPromise;
}
