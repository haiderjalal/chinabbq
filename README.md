# China BBQ · 东方红烧烤: website + AR menu

Next.js (App Router) site for China BBQ, Islamabad. Built on the design system: Tailwind CSS
with the ember/smoke palettes, Bebas Neue headings, Inter body text, and the shared component classes.

## Run it

```bash
npm install
cp .env.example .env.local   # optional: add Supabase keys to store reservations
npm run dev                  # http://localhost:3000
```

Production: `npm run build && npm start`, or deploy the repo to Vercel/Netlify.

## Pages and sections

| Route | Content |
| --- | --- |
<<<<<<< HEAD
| `/` | Hero, Story, Menu (4 tabs, AR links), Gallery (real photos), AR teaser, Drinks & combos, Reservation form, Visit |
| `/ar-menu` | AR menu: life-size 3D model of each dish, placed on the table |
=======
| `/` | Hero, Story, Menu (4 tabs, AR links, real-video badge), Gallery (real photos), AR teaser, Drinks & combos, Reservation form, Visit |
| `/ar-menu` | AR menu. Real-video dishes use WebXR video placement; others use the 3D viewer |
>>>>>>> origin/main

Header links scroll to the sections and highlight the one on screen.

## Where to edit

- `src/data/menu.js`: every dish, price, drink and combo. `id` = photo `public/menu/<id>.jpg` and model `public/models/<id>.glb`.
- `src/data/site.js`: name, tagline, address, phone, hours, map link. **Placeholders. Fill before the pitch.**
- `tailwind.config.js`: colour ramps (`ember-*`, `smoke-*`) and font families.
- `src/app/globals.css`: component classes (`btn-primary`, `btn-outline`, `section-heading`, `eyebrow`, `field-input`, `badge`).

## Reservations (Supabase)

1. Create a Supabase project. In the SQL editor, run `supabase/schema.sql`. It creates `reservations` with
   row-level security that only allows inserts from the browser.
2. Put the project URL and anon key in `.env.local` (see `.env.example`). Restart `npm run dev`.

Without the keys, the form runs in demo mode and does not store anything.

<<<<<<< HEAD
## AR and 3D models

- Dish photos: `public/menu/` (menu scans and top-down photos) and `public/gallery/` (extra photos).
- AR page (`src/components/ArMenu.js`): model-viewer. Android uses WebXR / Scene Viewer. iPhone needs a `.usdz` file (`ios-src`) for Quick Look.
- 3D dishes: `npm run models` (Python 3 + `pip install opencv-python-headless numpy trimesh scipy pillow`) builds one life-size GLB per dish into `public/models/`: a ceramic plate plus a photo-textured food dome shaped by the photo's luminance. Models are 24 cm across, so `ar-scale="fixed"` places them at true size.
- To upgrade a dish to a real scan, drop a `.glb` with the same name into `public/models/` and rebuild nothing else.
=======
## AR and real video

- Real footage: `public/video/*.mp4` (square 720×720 clips, no audio) and extra photos in `public/gallery/`.
- Video AR (`src/lib/videoAr.js`): Android Chrome only (WebXR + ARCore). A plate with the video on top is placed on the table.
- Model AR (`src/components/ArMenu.js`): model-viewer. Android uses Scene Viewer. iPhone needs a `.usdz` file (`ios-src`) for Quick Look.
- `npm run models` rebuilds the placeholder GLB dishes from `public/menu/`. Replace any file in `public/models/` with a real scan of the same name.
>>>>>>> origin/main

## Notes

- Photos are the restaurant's own (menu scans plus the real photos). Don't swap in stock images for the pitch.
- Fonts: Bebas Neue and Inter load through `next/font`. Chinese characters use system fonts.
