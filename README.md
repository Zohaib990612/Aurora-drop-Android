[README.md](https://github.com/user-attachments/files/36922549/README.md)
# Aurora Drop — Android app project

This project wraps the original Aurora Drop game in a native Android shell. It keeps the original game canvas, tiers, scoring, merge rules and Matter.js physics. Matter.js is bundled locally, so the game runs offline.

## Included Android changes
- Immersive full-screen portrait app.
- Touch-first layout; removed the bottom keyboard/mouse instruction strip.
- Play, Pause, Restart, Sound on/off and Quit controls.
- Automatic local save approximately once per second and on app background/close, plus immediate saves after drops/merges/control changes.
- Restores score, best score, current/next orb, danger timer and each orb's position/velocity/rotation.
- Native Quit button closes the Android activity after saving.

## Build the APK using only your phone
1. Create a GitHub account if you do not already have one.
2. In Chrome, create a new **public or private repository** named `aurora-drop-android`.
3. Upload the contents of this folder to the repository (the files inside this folder, not the enclosing folder).
4. Open the repository's **Actions** tab and allow GitHub Actions if prompted.
5. Select **Build Aurora Drop APK** and tap **Run workflow**. The first run may also start automatically after a push to `main`.
6. When the run finishes, open it and scroll to **Artifacts**. Download `Aurora-Drop-debug-apk`, extract the ZIP on your phone, then tap `app-debug.apk` to install. Android may ask you to allow installs from Chrome or your file manager.

The GitHub workflow builds a debug APK for personal installation. It is not a Play Store release build.

## Local build
Requires Node.js 20, Java 17 and Android SDK. Run `npm install`, `npx cap add android`, `node scripts/patch-android.js`, then `cd android && ./gradlew assembleDebug`.
