import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { initializeFirestore, doc, getDocFromServer, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
}, (firebaseConfig as any).firestoreDatabaseId);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}

testConnection();

export const loginWithGoogle = () => signInWithPopup(auth, googleProvider);
export const logout = () => signOut(auth);

export interface FirestoreErrorInfo {
  error: string;
  operationType: 'create' | 'update' | 'delete' | 'list' | 'get' | 'write';
  path: string | null;
  authInfo: {
    userId: string;
    email: string;
    emailVerified: boolean;
    isAnonymous: boolean;
    providerInfo: { providerId: string; displayName: string; email: string; }[];
  }
}

export const handleFirestoreError = (error: any, operationType: FirestoreErrorInfo['operationType'], path: string | null = null) => {
  if (error.code === 'permission-denied') {
    const errorInfo: FirestoreErrorInfo = {
      error: error.message,
      operationType,
      path,
      authInfo: {
        userId: auth.currentUser?.uid || 'anonymous',
        email: auth.currentUser?.email || '',
        emailVerified: auth.currentUser?.emailVerified || false,
        isAnonymous: auth.currentUser?.isAnonymous || true,
        providerInfo: auth.currentUser?.providerData.map(p => ({
          providerId: p.providerId,
          displayName: p.displayName || '',
          email: p.email || '',
        })) || [],
      }
    };
    throw new Error(JSON.stringify(errorInfo));
  }
  throw error;
};

export const seedDemoData = async (userId: string, userName: string) => {
  const demoDoubts = [
    {
      studentId: userId,
      studentName: userName,
      question: "How does React's Reconciliation work?",
      explanation: "I'm confused about how the virtual DOM actually updates the real DOM efficiently.",
      subject: "Programming",
      status: "answered",
      aiAnswer: "React uses a 'Diffing' algorithm to compare the new virtual DOM tree with the previous one. It identifies precisely what changed and updates ONLY those elements in the real DOM.",
      confidenceBoost: "Understanding reconciliation is key to writing high-performance React apps!",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    {
      studentId: userId,
      studentName: userName,
      question: "What is Rayleigh scattering?",
      explanation: "I heard it explains why the sky is blue. How does it work with different wavelengths?",
      subject: "Physics",
      status: "pending",
      aiAnswer: "Rayleigh scattering refers to the scattering of light by particles much smaller than the wavelength of the light. Shorter wavelengths (blue/violet) scatter more easily than longer ones (red).",
      confidenceBoost: "Physics explains the magic we see in the sky every day!",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    {
      studentId: 'system_demo_user',
      studentName: 'Alice Johnson',
      question: "Difference between TCP and UDP?",
      explanation: "I'm building a chat app and don't know which one to use for the messaging part.",
      subject: "Programming",
      status: "pending",
      aiAnswer: "TCP is connection-oriented and reliable (guaranteed delivery), while UDP is connectionless and faster but doesn't guarantee delivery. For chat, TCP is usually better.",
      confidenceBoost: "Networking fundamentals are the backbone of the internet!",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    {
      studentId: 'system_demo_user_2',
      studentName: 'Bob Smith',
      question: "How to calculate the derivative of sin(x)?",
      explanation: "I missed the lecture on trigonometric differentiation. Can you explain the limit definition?",
      subject: "Mathematics",
      status: "pending",
      aiAnswer: null,
      confidenceBoost: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }
  ];

  for (const doubt of demoDoubts) {
    await addDoc(collection(db, 'doubts'), doubt);
  }
};
