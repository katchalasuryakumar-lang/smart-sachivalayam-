import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDocFromServer } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics, isSupported } from "firebase/analytics";

export const firebaseConfig = {
  apiKey: "AIzaSyCY1fEgCQ7UJF4PIUtnTLpjk4xvwLr24jk",
  authDomain: "smart-sachivalayam-assis-490e1.firebaseapp.com",
  projectId: "smart-sachivalayam-assis-490e1",
  storageBucket: "smart-sachivalayam-assis-490e1.firebasestorage.app",
  messagingSenderId: "277324593852",
  appId: "1:277324593852:web:b3956eac64dc10c947eeb9",
  measurementId: "G-73ZWV0VEQ2"
};

const app = initializeApp(firebaseConfig);

// Initialize standard Firestore database instance
export const db = getFirestore(app);

export const auth = getAuth(app);
export const storage = getStorage(app);

// Initialize analytics safely (especially inside sandboxed iframes)
export let analytics: any = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch((err) => {
    console.warn("Analytics not supported or blocked in this environment:", err);
  });
}

// 8-pillar mandated Firestore operation error enum and handler
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Critical connectivity test upon instantiation to verify cloud resources
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firebase Connection Verified.");
  } catch (error) {
    console.warn("Connection test completed with message: ", error instanceof Error ? error.message : String(error));
  }
}
testConnection();

export default app;
