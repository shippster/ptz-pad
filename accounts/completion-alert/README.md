# Completion alert (email the lead)

Sends one email to the lead when a volunteer completes the camera training. "Completed" means
all 8 module quizzes passed and a medal on every required drill. The email holds only the
volunteer's nickname and that they finished. No other information is collected or sent.

It runs as a small Google Apps Script under the **Google account that owns the Firebase project**.
It reads Firestore with that account's own access, so no key or password is stored anywhere,
and the page's security rules don't change. It checks every 15 minutes and emails that same
account's Gmail.

## Set it up (about 5 minutes, once)

1. Signed in as the Firebase project's owner, open https://script.google.com and click **New project**. Name it "Camera training completion alert".
2. Replace everything in `Code.gs` with this folder's `Code.gs`.
3. Click **Project Settings** (the gear), tick **Show "appsscript.json" manifest file in editor**, open `appsscript.json` in the editor, and replace it with this folder's `appsscript.json`.
4. Choose **setup** in the function menu and click **Run**. Google asks you to allow the script to read Firestore, send email as you, and run on a schedule. Review and allow.
5. Done. `setup` also runs a first check, so anyone who has already finished is emailed right away.

To test it any time, run **checkNow**. To stop alerts, open **Triggers** (the clock icon) and delete the `checkNow` trigger.

Each volunteer is reported once. The list of who has been reported is kept in the script's
Project Settings, under Script Properties (`sent`).
