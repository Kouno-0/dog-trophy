import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '@/shared/services/firebase';
import { UserStats } from '@/shared/types/sighting';

const initialStats: UserStats = {
  totalSightings: 0,
  uniqueBreeds: 0,
  seenBreedIds: [],
  completedGroups: [],
  streak: 0,
  longestStreak: 0,
  lastSightingDate: '',
};

export async function signUp(email: string, password: string, displayName: string) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });
  await createUserDocument(credential.user.uid, displayName, email);
  return credential.user;
}

export async function signIn(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  // 初回ログイン時にドキュメントがなければ作成
  await ensureUserDocument(credential.user.uid, credential.user.displayName ?? '', email);
  return credential.user;
}

export async function logOut() {
  await signOut(auth);
}

async function createUserDocument(uid: string, displayName: string, email: string) {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, {
    displayName,
    email,
    photoURL: null,
    createdAt: serverTimestamp(),
    lastActiveAt: serverTimestamp(),
    stats: initialStats,
    settings: {
      locationEnabled: false,
    },
  });
}

async function ensureUserDocument(uid: string, displayName: string, email: string) {
  const userRef = doc(db, 'users', uid);
  const snapshot = await getDoc(userRef);
  if (!snapshot.exists()) {
    await createUserDocument(uid, displayName, email);
  }
}
