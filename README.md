# NeeKosam · నీ కోసం

A React love-letter creator for Telugu and English. A Node 24 server serves the Vite bundle and stores gifts and one reply per gift in SQLite.

## Local setup

Use Node 24 or later. Clone the project and start the development server

```sh
git clone https://github.com/harikapujari1234-tech/FRIENDS.git
cd FRIENDS
npm ci
npm run dev
```

Open http://localhost:3000 and select View demo or Create a surprise. Development mode is for local use only. Changes in the editor are in memory until you create a link. Leaving the editor loses the draft.

## Deployment

Deploy the repository to one persistent Node web service. GitHub Pages alone cannot run the API. Use a root domain over HTTPS. Set the build command to `npm ci && npm run build` and start command to `npm start`. The app reads PORT or defaults to 3000. Mount a persistent writable volume at /data and set DB_PATH=/data/stories.db. Otherwise data goes into stories.db in the working directory and can disappear during redeployment. Keep the database outside dist and public. Allow JSON bodies up to 25 MiB in your reverse proxy. Use a single instance and back up the volume.

Alternatively use Docker with a named volume.

```sh
docker build -t neekosam .
docker run --rm -p 3000:3000 -v neekosam-data:/data neekosam
```

Create real gifts on the final HTTPS domain. Localhost links open on the scanning device itself. Print a sufficiently large QR and scan the print before gifting. Keep the domain stable.

## Privacy and limits

- Send only the recipient link or QR. Anyone with it can access the gift unless a question is enabled. Answers are case insensitive and stored as salted scrypt digests. A guessable question offers limited protection.
- The management URL grants reply access and deletion. Do not send it. My surprises keeps management keys in this browser's local storage. Save a private bookmark for recovery. There are no accounts or email notifications.
- Content is **not end-to-end encrypted**. The host can read it. Delete a surprise from its management page to remove the active record. Backups and downloaded copies may persist. Polaroid includes the first photo directly in the downloadable artwork.
- Gifts support up to 12 resized photos and a 24 MiB serialized payload including audio/video encoding. Use short clips in browser-compatible formats. Recording and camera access require permission and HTTPS or localhost. Mirror and mist streams stay on device.
- Designed for personal use. Before allowing open public uploads, add creator authentication, storage quotas, moderation and retention controls. Configure rate limiting for your reverse proxy topology. Default limits may be shared across visitors behind a proxy.
- Each of the ten themes has its own illustration. The movie is a browser slideshow. Soft piano plays an original 93-second score rendered with FluidSynth and TimGM6mb. Music box uses Web Audio. You can also upload your own track.

## Reading a letter

Select Telugu Prema for a terrace overlooking Charminar, or Rainy Evening for a monsoon story. The homepage scene carries through to Create a surprise. The creator can add a personal P.S. before sharing. Recipients can use the chapter counter to revisit memories, save the letter as a PNG and grow a downloadable bouquet. These downloads stay on the recipient’s device. Sound starts with the recipient’s interaction and can be turned off. The demo uses fictional names and memories.

## Personal touches

The creator can open these chapters under Little surprises or on the final review screen. Edit the prefilled text, clear a single idea, or switch off a chapter to omit it from the shared story. Older links still work without the optional chapters.

- **What I really mean** reveals a personal thought behind each familiar Telugu message. Try `#demo/meanings`.
- **A postcard from someday** flips over to show a note from an imagined future. Save postcard downloads the illustration, note and names in one image. Try `#demo/postcard`.
- **A little more time** offers three date ideas, including a long-distance option. Choosing one adds it to the draft on the final page. The recipient can remove it before sending their one reply. This chapter is omitted for A fresh start. Try `#demo/dates`.

## Cards and films

Choose one of seven invitations from the management page. Clear Include names to leave both names off the printed artwork. The Polaroid design still includes the first photo. Save QR creates a 1080 × 1920 PNG. On browsers supporting file sharing, Share card sends that image through the device share sheet.

At the final chapter, choose Our little film. Keep the tab visible while it records four seconds per scene. The 720 × 1280 movie includes excerpts, up to three photos and optional NeeKosam piano music. It uses Canvas and Web Audio locally, with WebCodecs via Mediabunny when available and a real-time MediaRecorder fallback. Save film downloads MP4 or WebM depending on browser support. Offline copies of films and cards remain accessible after the gift is deleted.

## Verification

Run `npm run build && npm start`. In a second shell run `npm test` with Chromium installed. Set CHROME to its executable path if different from /usr/bin/chromium. BASE can point at a local test server. The test creates and removes a sample gift, checks mobile and desktop widths, decodes QR images and verifies restricted access and replies.
