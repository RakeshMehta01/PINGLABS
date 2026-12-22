# Phase 5 — Firebase Firestore & Netlify Environment Setup

This guide explains how to connect the live `/api/enquiries` endpoint to Firebase Firestore and view incoming enquiries in the Firebase Console.

---

## 1. Create the Firebase Project & Firestore Database

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a new project (for example, `your-firebase-project-id`).
2. Open **Build → Firestore Database → Create database**.
3. Choose **Production mode** and select the **`asia-south1` (Mumbai)** region (lowest latency for Indian learners; works globally).
4. In **Firestore Database → Rules**, paste the contents of `firestore.rules` from the project root and publish:
   ```
   rules_version = '2';

   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if false;
       }
     }
   }
   ```
   All writes go exclusively through `/api/enquiries` on the server using the Firebase Admin SDK, so public client SDK access remains completely closed.

---

## 2. Generate a Service Account Key

1. In Firebase Console, open **Project settings (gear icon) → Service accounts**.
2. Click **Generate new private key** and download the JSON file.
3. **Never commit this JSON file to Git.** Store it securely outside the repo.

From that JSON file, extract three values:
- `project_id` → `FIREBASE_PROJECT_ID`
- `client_email` → `FIREBASE_CLIENT_EMAIL`
- `private_key` → `FIREBASE_PRIVATE_KEY`

---

## 3. Configure Local Development (`.env.local`)

Copy `.env.example` to `.env.local` in the project root and fill in the three Firebase Admin variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.in
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project-id.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
NEXT_PUBLIC_ANALYTICS_ENABLED=false
```

---

## 4. Configure Netlify Production Environment Variables

In **Netlify → Site configuration → Environment variables**, add:
- `NEXT_PUBLIC_SITE_URL` = `https://pinglabs.com`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY` (paste with `\n` preserved; `src/lib/firebase/admin.ts` converts escaped `\n` automatically)

---

## 5. Viewing & Managing Enquiries in Firebase Console

Open **Firestore Database → Data → `enquiries`** to view every submitted enquiry:
- `referenceId` (e.g., `PL-2026-AB12CD`)
- `fullName`, `email`, `phoneE164`, `country`, `background`
- `preferredBatch` (`weekday` or `weekend`), `courseInterest` (`ccna`), `message`
- `consentAccepted`, `consentPolicyVersion` (`v1.0`), `consentTimestamp`
- `status` (`new` initially — you can update directly in Console to `contacted`, `interested`, `enrolled`, `closed`, or `spam`)
- `createdAt`, `updatedAt`
