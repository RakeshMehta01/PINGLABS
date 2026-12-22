import { cert, getApp, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

export class FirebaseNotConfiguredError extends Error {
  constructor() {
    super(
      "Firebase Admin credentials are not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY."
    );
    this.name = "FirebaseNotConfiguredError";
  }
}

function getFirebaseCredentials() {
  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const rawPrivateKey = process.env.FIREBASE_PRIVATE_KEY;
  const privateKey = rawPrivateKey
    ? rawPrivateKey.replace(/\\n/g, "\n").trim()
    : undefined;

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  return { projectId, clientEmail, privateKey };
}

export function isFirebaseConfigured(): boolean {
  return getFirebaseCredentials() !== null;
}

function getAdminApp(): App {
  if (getApps().length > 0) {
    return getApp();
  }

  const creds = getFirebaseCredentials();
  if (!creds) {
    throw new FirebaseNotConfiguredError();
  }

  return initializeApp({
    credential: cert({
      projectId: creds.projectId,
      clientEmail: creds.clientEmail,
      privateKey: creds.privateKey,
    }),
  });
}

export function getAdminFirestore(): Firestore {
  return getFirestore(getAdminApp());
}
