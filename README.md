# China BBQ · 东方红烧烤: Landing page + AR menu

A Next.js (App Router) landing page for China BBQ, Islamabad, with an animated hero, a full
menu built from the printed menus, and an AR menu page that places dishes on a real table.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Deploy to Vercel or Netlify with no extra config (`npm run build`).

## Pages

| Route        | What it is                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------ |
| `/`          | Landing page: animated hero, story, signature dishes, full menu tabs, drinks & combos, AR teaser, visit |
| `/ar-menu`   | AR menu: pick a dish, press **View on my table** to place it on a real surface (WebXR / Scene Viewer) |
| `/ar-menu?dish=beef-noodles` | Opens the AR page with a specific dish selected (every dish card has an AR link) |

## Where to edit content

- `src/data/menu.js`: every dish, price, drink and combo, transcribed from the two printed menus.
  Each `id` is the photo name in `public/menu/` and the 3D model name in `public/models/`.
- `src/data/site.js`: name, address, phone, opening hours and the Google Maps link.
  **These are placeholders. Fill them in before the pitch.**
- `src/app/globals.css`: colours (`--crimson`, `--ember`, `--gold`), fonts and spacing.
- `public/logo/`: the China BBQ and Dong Fanghong logos, cut from the printed menu.

## AR models

`public/models/*.glb` are generated from the menu photos by `scripts/build-models.mjs`
(`npm run models`). Each is a ceramic plate with the dish photo on a domed surface, at real
scale (about 24 cm plate).

These are a **stand-in**: they use 2D photos, so they are not true 3D food. For a
photoreal result, replace any file with a `.glb` of the same name (photogrammetry scan or an
artist model of the dish). The AR page picks it up automatically, with no code change.

### Platform notes

- **Android (Chrome)**: full AR placement on the table via WebXR, with Scene Viewer as fallback.
- **iPhone / iPad**: the viewer shows the 3D dish, but Quick Look AR needs a `.usdz` file
  (add an `ios-src` attribute to `<model-viewer>` in `src/components/ArMenu.js`). Export one
  from each `.glb` with Apple's Reality Converter.
- AR needs HTTPS in production (camera access). Localhost works for testing.

## Pitch checklist

- [ ] Fill in the address, phone and hours in `src/data/site.js`
- [ ] Confirm the spelling of the drinks list (the printed menu has a few typos, e.g. "Fresh lume" is shown as "Fresh Lime")
- [ ] Shoot real dish photos. The menu scans are low resolution, so they limit the AR look.
- [ ] Replace the models in `public/models/` with scans or artist 3D models for the photoreal AR look
- [ ] Deploy and open `/ar-menu` on an Android phone to show the owner the AR demo
