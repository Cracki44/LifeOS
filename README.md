# LIFEOS — Discipline your life

An installable web app (PWA). No account, no server: everything is stored on your device.

## Install on Android
The app must be served from an https address (opening index.html from Downloads will not install it).
1. Unzip LIFEOS-app.zip.
2. Upload the files to a static host, for example GitHub Pages or Netlify Drop.
3. Open the address in Chrome, then menu > Add to Home screen > Install.
4. Open the installed app, then Settings > Turn reminders on.

Keep the same address. Data belongs to the address it was entered on.

## Try on a computer
    cd dist && python3 -m http.server 8000     # then open http://localhost:8000

## Day chat (Home)
Type "today is holiday", "tomorrow is holiday", "normal day", or ask "is today a holiday?". A holiday uses the Sunday
routine and Sunday workout for that date only. It understands these simple commands; it is not an AI chatbot.
An exported calendar file does not know about holidays.

## Limits of a web app
- Reminders: fire only while the app is open or recently in the background. Android may delay or suspend them.
  Alternative: Settings > Export calendar file (.ics) and import it into a calendar app. Check that alerts are on after
  importing, and export again after changing times.
- Music: files are picked by you and copied into the browser's storage (this uses extra space). Clearing site data
  deletes them. The app cannot scan your phone's music folder.
- Background audio: normally works in Chrome on Android with lock-screen controls, but battery savers can stop it.
  iPhone behaviour differs and its volume is set only by the hardware buttons.
- Formats: MP3, WAV, M4A/AAC, OGG, FLAC where the browser can decode them. Title, artist and art are read from MP3
  (ID3v2.3+) and M4A tags; other files use the file name.
- Visualizer: needs captureStream support (Chrome). Elsewhere it stays blank and playback is unaffected.
- No home-screen widget, no phone alarm, no sync between devices. Use Settings > Backup (music not included).

## How the numbers work
- Daily habit %: done / applicable habits (N/A excluded).
- Streak day: at least the target % (default 80).
- 7-day consistency: average daily % since your first record.
- Growth graph: habits marked done.
- Bad-habit graph: habits you marked missed/slipped. On a past day with any record, an unticked study target, or an
  unticked workout on Monday–Friday, also counts. Saturday and Sunday never count as a missed workout.
  A day with no record at all is left blank.

## Code
    src/data.ts     default routines, habits, workouts
    src/store.ts    storage (IndexedDB) and all calculations
    src/ui.ts       shared components and charts
    src/home|habits|workout|health|music.ts   the five pages
    src/chat.ts     day chat commands
    src/extras.ts   focus, weekly report, settings, reminders, backup
    src/main.ts     navigation and actions
    public/         styles, manifest, service worker
    build.py        python3 build.py  (needs tsc and Pillow)
    tests/e2e.js    node tests/e2e.js (needs Playwright, and ffmpeg-made files in tests/media)

TypeScript with no framework or chart library; graphs are hand-drawn SVG. This was chosen over Expo because packages
could not be downloaded where it was built.
