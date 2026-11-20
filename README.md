# Baby in Bloom — GitHub Pages + Firebase (no paid plan required)

A responsive invitation for **Sunday, January 31, 2027 at 11:00 AM Eastern**, **Watercrest, Parkland, Florida**.

## Features
- Luxury floral, mobile-friendly website
- RSVP with guest count, optional email and note; stored privately in Firestore
- Live Team Boy / Team Girl predictions (public aggregate, no guest names)
- Eight gifts that can be reserved and released, with Firestore transactions to avoid duplicate reservations
- Organizer-only RSVP dashboard and CSV export
- Google Calendar event link and map search

## 1. Create a Firebase project
1. Visit https://console.firebase.google.com/ and create a project. Choose the **Spark (no-cost)** plan. You do not need billing for this demo.
2. In **Project settings → Your apps**, add a **Web app** (`</>` icon). Copy its `firebaseConfig` values into `firebase-config.js`.
3. Go to **Build → Authentication → Sign-in method** and enable **Anonymous** and **Google** providers. Set the support email for Google.
4. In **Authentication → Settings → Authorized domains**, add your GitHub Pages hostname (for example `yourusername.github.io`). The GitHub hostname must be authorized for Google sign-in.
5. Go to **Build → Firestore Database → Create database**, choose a location and start in **production mode**. Do not use test mode as your final security setup.
6. Open **Firestore Database → Rules** and paste the contents of `firestore.rules`. Replace `REPLACE_WITH_YOUR_GOOGLE_EMAIL@gmail.com` with the Google account you will use for organizer login. **Publish** the rules.
7. Important: The `firebaseConfig` identifiers are public client configuration, not admin secrets. **Never put service account keys or admin SDK credentials in GitHub.**

## 2. Publish with GitHub Pages
1. Create a **public** repository named `baby-in-bloom` at https://github.com/new.
2. Upload **all the files** from this ZIP, keeping `index.html`, `app.js`, `styles.css`, `firebase-config.js`, `firestore.rules` and `assets/` in the same relative paths.
3. Go to **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, branch **main**, folder **/(root)** and save.
4. Wait a few minutes. Your URL will resemble `https://YOUR-USERNAME.github.io/baby-in-bloom/`.
5. Open the website in a private/incognito window to test guest RSVP, votes and gift reservations.
6. Open **Organizer**, sign in with the exact Google email specified in the rules, and test the dashboard.

## 3. How guests use it
- Guests may RSVP, vote, and reserve one or more gifts.
- Their anonymous Firebase account is tied to the browser profile; clearing browser data, switching devices, or using a private window creates a new account. It is not a strong one-person-one-vote guarantee.
- A gift reservation can be released only from the same anonymous account or by the organizer (using Firebase Console to delete the document if necessary).
- A guest's RSVP is private to that browser's anonymous user and the organizer. Other guests see only gender choices and reservation status, not RSVP names.
- Organizer dashboard counts RSVPs and guests. It refreshes when opened; refresh the page to see new RSVPs.

## 4. Customize
- Event text and location: edit `index.html`.
- Gift types: edit the `gifts` array in `app.js` **and** the allowed gift IDs in `firestore.rules`.
- Theme: edit `styles.css`.
- If you have an exact venue address, replace the Google Maps search link in `index.html`.
- The Add to Calendar link currently creates a 3-hour event, 11:00 AM–2:00 PM Eastern, for Jan 31, 2027; edit the duration in `app.js` if needed.

## Free-tier considerations and limitations
- GitHub Pages is free for eligible public repositories. The site and its code/assets are publicly accessible.
- Firebase Spark offers no-cost quotas, not unlimited traffic. Check the current quotas in Firebase Console. No automatic guarantee against abuse or unexpectedly high usage.
- Public guests are anonymous, so malicious users can create multiple accounts and vote repeatedly; consider App Check, invite tokens, and a more robust authenticated flow if fraud resistance matters.
- The guest-side list of vote documents and gift reservations is readable by anonymous visitors. It contains **no names, emails, or notes**, but exposes random Firebase user IDs. Do not put personal details into those documents.
- **No guest names are published**. RSVP collection reads are organizer-only; security is enforced by Firestore rules, not just by hidden buttons.
- Organizer email is checked in the Firestore rules; someone else signing into Google cannot read RSVPs even if the dashboard appears.
- The gift list is a **reservation list**, not a checkout or purchase system. No external retailer integration is included.
- Firestore `rules` are installed via Firebase Console; simply uploading `firestore.rules` to GitHub does **not** activate them.
- For more advanced production security, use dedicated admin claims, rate limiting, and anti-abuse controls. This project is suitable for a small personal event, not a high-risk public application.

## Troubleshooting
- “Preview mode” → edit `firebase-config.js` and republish GitHub Pages.
- “auth/unauthorized-domain” → add the GitHub Pages domain under Firebase Authentication Authorized domains.
- “permission-denied” → verify Firestore rules are published and the organizer email matches exactly.
- “Sign-in failed” → ensure Anonymous provider is enabled.
- Empty dashboard → sign in with the specified Google email and confirm Firestore security rules.
- Firestore database not created → create it first in Firebase Console.
