JEE CHEMISTRY AUDIO TUTOR - INSTALLABLE PWA + AI TUTOR

DEPLOY
1. Upload this ZIP to a new Netlify deploy or connect the extracted folder to the existing GitHub repository.
2. In Netlify Site configuration > Environment variables, set SARVAM_API_KEY.
3. Keep the key only in Netlify. Never put it in index.html or GitHub.
4. Deploy/redeploy. Open the HTTPS site in Android Chrome and choose Install App / Add to Home Screen.

AI TUTOR
- netlify/functions/tutor.js uses Sarvam Chat Completion API: /v1/chat/completions, model sarvam-105b-conversations.
- netlify/functions/tts.js provides Sarvam Bulbul v3 voice.
- Both use the server-side SARVAM_API_KEY. AI requests need internet and may consume paid credits; check the provider dashboard and have a parent/guardian review any billing before enabling paid usage.

OFFLINE
- The PWA shell, chapter list/sample lessons and local notes are cached/stored on the device after first successful online load.
- AI Tutor and generating new AI voice require internet.
- Audio generated from the server is not automatically saved for offline playback.
- Browser storage can be cleared by Android/Chrome; export notes periodically.

IMPORTANT
This remains a starter content library with short sample lessons, not a complete Class 11 + 12 JEE course or verified full question bank. Add full original chapter content and questions in a separate content expansion before claiming course completion.


COURSE UPDATE
This build includes an offline-accessible structured JEE Main Chemistry course library covering the 20 broad syllabus units: topic checklists, key formulas/rules, one worked concept example, and two self-check questions per unit. It is a study companion, not a replacement for complete textbooks, classroom instruction, official syllabus PDFs, or a full-length verified question bank. Check the current NTA bulletin for final exam-year syllabus changes.
