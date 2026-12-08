JEE CHEMISTRY STUDY APP — GEMINI TUTOR FIX

WHAT IS INCLUDED
- Installable PWA (Android Chrome: menu > Install app / Add to Home screen)
- Offline shell, saved notes and existing study units
- Secure Gemini tutor Netlify Function at netlify/functions/tutor.js
- Existing Sarvam voice function at netlify/functions/tts.js

IMPORTANT
This package contains original study notes and a 20-unit JEE chemistry study library. It is NOT a verbatim copy of the complete NCERT Class 11/12 textbooks. Copyrighted NCERT books must not be copied wholesale; use official NCERT books separately and add original explanations/practice material in the app.

DEPLOY
1. Extract this ZIP. Upload/replace ALL files in your GitHub repository, keeping the folder structure.
2. Ensure these exact paths exist in the repository root:
   netlify/functions/tutor.js
   netlify/functions/tts.js
   netlify.toml
   index.html
   manifest.webmanifest
   sw.js
3. Netlify > Site configuration > Environment variables:
   GEMINI_API_KEY = your Gemini key (secret; never put it in index.html or share it)
   SARVAM_API_KEY = your Sarvam key (for AI voice)
4. Netlify > Deploys > Trigger deploy > Deploy site. Wait until Published.
5. Test POST function from the app by asking a chemistry question. Opening the function URL in a browser uses GET and should show Method not allowed; that is normal.
6. Open the site in Android Chrome > menu (three dots) > Install app / Add to Home screen.

If the app is already installed, open the website once online to refresh the updated service worker, then close and reopen the installed app.
