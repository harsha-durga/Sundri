SIMPLE Fv4 – Android app (WebView wrapper)            Voice Based Business Assistant
=========================================================================================
STATUS: written without an Android SDK, so it has NOT been compiled or run. Expect to build it once
in Android Studio and fix any small issue the compiler reports. The web page inside (assets/index.html)
is the tested Fv4 portal (417 self-checks passed in Chromium).

BUILD (5 minutes)
 1. Install Android Studio (Koala or newer). File > Open > choose this folder ("and4").
 2. Let Gradle sync (it downloads Gradle 8.7, Android Gradle Plugin 8.5.2, Kotlin 1.9.24 – internet needed once).
 3. Plug in an Android phone (USB debugging on) or start an emulator, press Run.
 4. For an installable file: Build > Build Bundle(s)/APK(s) > Build APK(s). For Google Play: Build > Generate
    Signed Bundle (AAB) and keep the key file safe.

ON THE PHONE (do once)
 - Allow the Microphone when asked.
 - Settings > System > Languages > Text-to-speech: install the Kannada voice data (Google).
 - Optional, for listening without internet: Google app > Settings > Voice > Offline speech recognition >
   download Kannada and English.
 - Keep "Google" (speech recognition) up to date.

WHAT THE APP DOES
 - Starts listening by itself when opened (the "Start Sundri" tap is not needed).
 - Listens with the phone's native SpeechRecognizer, speaks with the phone's TextToSpeech (Kannada if installed,
   otherwise Roman Kannada / English), keeps the screen on.
 - CSV and Backup files are saved to the Downloads folder; Print/PDF uses Android's print dialog;
   "Restore backup" opens the phone's file picker.
 - The Back button returns to the Billing tab first, then leaves the app.
 - Data (items, bills, credit book) is kept in the app's storage; uninstalling the app deletes it – take a Backup first.

HOW THE PAGE AND THE APP TALK (contract)
 page -> app : window.AndroidVoice.{hasRecognizer, hasMicPermission, start(lang), stop, hasTts(lang),
               speak(text, lang, pitch, rate, id), stopSpeak, saveFile(name,text,mime), printPage}
 app -> page : window.SimpleVoice.{onResult(alts,isFinal), onEnd, onError(code), onSpeakEnd(id), onBack}
 To update the portal later: replace app/src/main/assets/index.html with the new file and rebuild.

FOLDERS
 app/            the Android project (Kotlin MainActivity, manifest, icons, splash)
 store/          Play Store pictures: 512 icon, 1024x500 feature graphic, 1080x1920 splash cover,
                 4 real screenshots, store_listing.txt, privacy_policy.md (add your e-mail before publishing)
 pwa/            alternative without an app: host Fv4.html with these files over HTTPS and use "Add to Home screen"
                 (icons, manifest.webmanifest, sw.js). Voice then uses Chrome's own speech recognition.

TEST CHECKLIST ON A REAL PHONE
 1 open app -> splash -> Billing screen, mic starts, no tap needed   2 say "ಸುಂದ್ರಿ ಈರುಳ್ಳಿ ಎರಡು ಕೆಜಿ" -> line appears
 3 she answers aloud (Kannada voice)   4 "ಒಟ್ಟು ಎಷ್ಟು" -> total   5 "ಹೊಸದು" -> saved, new bill
 6 Records -> CSV -> file in Downloads   7 lock/unlock the phone -> listening resumes   8 switch internet off -> she tells you
