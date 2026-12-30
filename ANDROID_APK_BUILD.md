# Building the MUSLIM OS Android APK

The native Capacitor Android project is already generated and configured in `android/` (App ID: `com.elaybanizar.muslimos`, Version: `2.5.0`).

Because the Android SDK and JDK are not installed in this cloud workspace, compile the `.apk` file using either option below.

## Option 1: Automatic APK build on GitHub (no local setup)

1. Push this repository to GitHub.
2. Open the **Actions** tab and run **Build Android APK** (it also runs automatically on push to `main` or `master`).
3. Download `MUSLIM-OS-Android-APK` from the workflow run artifacts to get `MUSLIM-OS-v2.5.0-debug.apk`.
4. Transfer it to your Android phone and install it.

*(Optional)* Add a repository secret named `VITE_API_BASE_URL` pointing to your hosted MUSLIM OS backend server URL (for example `https://your-server.example.com`) so Muslim AI works automatically inside the APK. You can also set or change the server URL anytime inside **Settings -> Muslim AI Server URL (Android APK)**.

## Option 2: Build locally with Android Studio or Gradle

Requirements:
- Node.js 22+
- JDK 21
- Android Studio (with Android SDK API 36)

Commands:

```bash
npm install
npm run cap:sync
npm run android:debug
```

The generated APK will be located at:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

For a signed release APK (for Google Play or public distribution), open the project in Android Studio with:

```bash
npm run cap:open
```

Then select **Build -> Generate Signed Bundle / APK -> APK**.
