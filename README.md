# Cinematic anime-inspired portfolio

Vite + React + TypeScript · React Three Fiber (WebGL cloud/sky shader + particles) · GSAP · Framer Motion · Lenis smooth scroll · generative Web Audio score.

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # static site in /dist (deploy to Netlify as-is)

## Edit your content
Everything lives in `src/content.ts`. Lines marked `// REPLACE` are placeholders
(email, Instagram, CV path, previous qualification, experience dates, project links/screenshots).
Add a project = add one object to `PROJECTS` (optionally `image: ['/images/x.webp']`, `video`, `live`).

## Google Flow videos
Export your 8 clips (H.264 MP4, 1080p, no audio) and drop them in `public/videos/` with these names:

| File | Used in |
|---|---|
| scene1-landing.mp4 | Hero background (loops while visible) |
| scene2-meteor.mp4 | Meteor-shower interlude (scroll-scrubbed) |
| scene3-city.mp4 | City-sunset interlude |
| scene4-railway.mp4 | Railway-crossing interlude |
| scene5-mountain.mp4 | Mountain-twilight interlude |
| scene6-ribbon.mp4 | Red-ribbon interlude |
| scene7-constellation.mp4 | Skills background (loops while visible) |
| scene8-final.mp4 | Final path interlude |

If a file is missing, a hand-built procedural anime scene plays in its place, so nothing is ever blank.
For smooth scroll-scrubbing, re-encode with every frame a keyframe:
    ffmpeg -i in.mp4 -c:v libx264 -g 1 -crf 23 -an -movflags +faststart public/videos/scene3-city.mp4

## Controls
Scroll · ←/→ or PageUp/PageDown jump between main sections · M toggles sound · Esc closes a project.
Easter eggs: click the comet (meteor shower), click a red ribbon, click constellations, hover buildings.
