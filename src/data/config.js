const e = import.meta.env;
export const firebaseConfig = {
  apiKey: e.VITE_FIREBASE_API_KEY, authDomain: e.VITE_FIREBASE_AUTH_DOMAIN, projectId: e.VITE_FIREBASE_PROJECT_ID,
  messagingSenderId: e.VITE_FIREBASE_MESSAGING_SENDER_ID, appId: e.VITE_FIREBASE_APP_ID,
};
export const cloudinary = { cloud: e.VITE_CLOUDINARY_CLOUD_NAME, preset: e.VITE_CLOUDINARY_UPLOAD_PRESET };
/** Without Firebase keys the app runs in demo mode: data stays in this browser only. */
export const LIVE = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
/** The owner's login from .env.local, used only without Firebase: { email, name, salt, hash } or null. */
export const LOCAL_ADMIN = typeof __LOCAL_ADMIN__ === 'undefined' ? null : __LOCAL_ADMIN__;
// Load only the code the visitor needs
export const publicData = () => (LIVE ? import('./cloudPublic.js') : import('./local.js'));
export const adminData = () => (LIVE ? import('./cloudAdmin.js') : import('./local.js'));
