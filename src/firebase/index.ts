import * as admin from "firebase-admin";
// import serviceAccount from "./genaiFirebase";

// Import the service account object from the TypeScript file
// import serviceAccount from "./liveopsFirebase";

// Initialize Firebase Admin SDK
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
    });
}

export default admin;