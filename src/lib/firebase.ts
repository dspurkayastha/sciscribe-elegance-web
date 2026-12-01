"use client";
import { initializeApp, getApps } from "firebase/app";
import { getFirestore, addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getStorage, ref, uploadBytes } from "firebase/storage";

// Public web config (Firebase web keys are not secrets; access is set by the rules).
const config = {
  apiKey: "AIzaSyDpz9g5-po850P8WT3sl0npRgxqQf0NuH8",
  authDomain: "sciscribe-solutions.firebaseapp.com",
  projectId: "sciscribe-solutions",
  storageBucket: "sciscribe-solutions.firebasestorage.app",
  messagingSenderId: "481289370765",
  appId: "1:481289370765:web:b6ae24eceebd42ba45f6c4",
};

const app = getApps()[0] ?? initializeApp(config);

export async function save(col: "contacts" | "feedback", data: Record<string, unknown>) {
  await addDoc(collection(getFirestore(app), col), { ...data, createdAt: serverTimestamp() });
}

// Storage rules allow write only, so we keep the path, not a download URL.
export async function uploadFile(file: File): Promise<string> {
  const safe = file.name.replace(/[^\w.\-]+/g, "_").slice(-80);
  const path = `contact_uploads/${crypto.randomUUID()}-${safe}`;
  await uploadBytes(ref(getStorage(app), path), file, { contentType: file.type || "application/octet-stream" });
  return path;
}
