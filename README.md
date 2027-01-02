# Punjabi Lern-App (Level 0 → Theth Malwai & Song-Texte)

Direkt deploybare Web-App für Vercel ohne Build-Schritt (`index.html`, `data/punjabi-data.js`, `api/gemini.js`).

## Struktur
- `index.html` – Haupt-App inkl. `/api/gemini`-Proxy-Umleitung, IndexedDB-Audio-Cache und allen 6 Lernbereichen
- `data/punjabi-data.js` – 7-Stufen-Gurmukhi-Kurs, Laga Matra, 20 geschlechtsangepasste Satzkarten, 40 Malwai-/Song-Wörter, 14 Minimalpaare, 4 Mini-Dialoge, 5 Shadowing-Drills
- `api/gemini.js` – Sicherer Vercel-Proxy (nutzt `GEMINI_API_KEY` aus den Vercel Environment Variables)
- `scripts/check-punjabi-app.mjs` – Qualitäts- und Syntax-Check (`node scripts/check-punjabi-app.mjs`)
