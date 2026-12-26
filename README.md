# Speak Your Stop
University Design Thinking prototype. **All routes, stops and coordinates are fictional DEMO DATA.**

## Run in VS Code (needs Node.js 18 or newer)
1. Right-click the ZIP > Extract All.
2. VS Code: File > Open Folder > choose `speak-your-stop` (the folder with package.json).
3. Terminal > New Terminal.
4. `npm install` (needs internet once)
5. `npm run dev`, then open http://localhost:5173 in Chrome.

## Production build and offline test
1. `npm run build`
2. `npm run preview`, open http://localhost:4173 once while the server runs.
3. Reload once, then DevTools (F12) > Network > Offline, and reload. The app should still open.
The service worker runs only in the production build, not in `npm run dev`.

## Test checklist
- Demo: Home > Start demonstration > Next stop until "approaching".
- Search: "Final" > Final Destination > Demo Route A1 > View route > Start journey.
- Voice: Settings > Test voice, then try Mute during a journey.
- Calm Mode: on by default; turning it off gives a faster, louder voice and vibration near the destination (supported phones).
- GPS: Find my nearest stop > Use my GPS (or Simulate location).
- Mobile layout: F12 > device toolbar > 360, 390, 430, 768, 1024, 1366, 1920 px.

## Limitations
- GPS, service worker and installation need localhost or HTTPS. Opening the laptop's IP address on a phone will not provide them; deploy `dist/` to an HTTPS host.
- Offline voice depends on voices installed on the device.
- Phone browsers may pause GPS and speech when the screen is locked.
- iPhone install: Safari > Share > Add to Home Screen.
# speak-your-stop
