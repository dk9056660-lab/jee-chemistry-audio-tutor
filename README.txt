JEE Chemistry Audio Tutor — Natural AI Voice integration-ready package

Included:
- index.html: existing starter lessons + Male/Female AI voice selection + audio controls
- manifest.webmanifest and sw.js: PWA files
- netlify/functions/tts.js: secure server-side Sarvam TTS proxy
- netlify.toml: Netlify publish and Functions configuration

IMPORTANT:
1. This package is NOT yet a complete JEE Chemistry course. Existing lesson content remains sample content.
2. Natural AI Voice requires a Sarvam API key and a Netlify deployment that builds/deploys Functions.
3. Never put the API key in index.html or any public file.
4. In Netlify site settings, add environment variable:
   Key: SARVAM_API_KEY
   Value: (your Sarvam API key)
   Then redeploy the site.
5. Use a parent/guardian's help before creating an account, enabling billing, or adding a paid API key. Check current free credits and pricing first.
6. Voices configured: Bulbul v3 speaker "shubh" (male) and "priya" (female). API text requests are split into <=2200 character chunks by the browser.
7. A simple drag-and-drop static deploy may not deploy serverless Functions. Deploy using a Netlify workflow that includes the netlify/functions folder and netlify.toml (for example, a Git-connected build or Netlify CLI). Do not assume the function works until tested after deployment.

The browser sends lesson text to /.netlify/functions/tts. The function sends it to Sarvam API using the server-side SARVAM_API_KEY and returns MP3 audio.
