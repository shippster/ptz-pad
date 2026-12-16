// Turns on practice-camera accounts (a nickname and a training key; no email or other details).
// Leave it as null to keep progress in each browser only.
// To switch accounts on, follow "Practice camera accounts" in the README, then paste the
// web app config from the Firebase console here, for example:
//   window.PTZ_FIREBASE_CONFIG = { apiKey: '...', authDomain: '...', projectId: '...', appId: '...' };
// This config is meant to be public; the rules in accounts/firestore.rules protect the data.
// Firebase project: LW Broadcaster Training (lw-broadcaster-training), set up 2026-12-15.
window.PTZ_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyB1XKh2TtnzIWd34bEtkc5Ra6p92j-678c',
  authDomain: 'lw-broadcaster-training.firebaseapp.com',
  projectId: 'lw-broadcaster-training',
  storageBucket: 'lw-broadcaster-training.firebasestorage.app',
  messagingSenderId: '79294768709',
  appId: '1:79294768709:web:3ff8e5eaa1935e5b7c652c',
};
