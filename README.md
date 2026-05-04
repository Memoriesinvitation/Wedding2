# Memories Invitation Template

This folder contains a reusable HTML, CSS, and JavaScript invitation website built for events like weddings, engagements, birthdays, Valentine's Day, and similar celebrations.

## Files

- `index.html`: Page structure and section templates.
- `styles.css`: Design system, layout, animation, responsiveness, and visual styling.
- `config.js`: The main editable file for names, colors, fonts, links, text, images, music, and section visibility.
- `app.js`: Reads `config.js` and renders the invitation.
- `assets/images/`: Put all event photos here.
- `assets/audio/`: Put the event song here.

## Main Editable Areas

### 1. Change the names once for the whole website

Open `config.js` and edit:

```js
brand: {
  names: ["Lina", "Omar"]
}
```

The hero section uses this single array and builds the main invitation names from it.
The loading screen also uses the same names automatically.

### 2. Change the full color palette

Open `config.js` and edit:

```js
theme: {
  colors: {
    background: "#f8f3ee",
    surface: "#ffffff",
    surfaceSoft: "#ebe6db",
    ink: "#4f3f33",
    inkMuted: "#7f6c5f",
    accent: "#c8b079",
    accentDeep: "#485b46",
    accentSoft: "#afb2a6",
    accentBold: "#07332c",
    border: "rgba(79, 63, 51, 0.14)",
    shadow: "rgba(7, 51, 44, 0.12)"
  }
}
```

These values are converted into CSS variables automatically, so you only need to change them in one place.

Suggested palette based on your screenshot:

- `accentBold`: `#07332c`
- `accentDeep`: `#485b46`
- `accentSoft`: `#afb2a6`
- `accent`: `#c8b079`
- `surfaceSoft`: `#ebebed`

### 3. Change fonts

Open `config.js` and edit:

```js
theme: {
  fonts: {
    heading: "'Cormorant Garamond', serif",
    body: "'Manrope', sans-serif",
    accent: "'Allura', cursive",
    ui: "'Marcellus', serif"
  }
}
```

If you want different fonts, update both the font names in `config.js` and the font import in `index.html`.

### 4. Change the event type, text, titles, and details

Open `config.js` and edit these areas:

- `brand`
- `event`
- `details`
- `music`
- `gallery`
- `rsvp`
- `closing`

You can customize the page for a wedding, birthday, engagement, or any other occasion from there.

### 5. Loading screen

Open `config.js` and edit:

```js
brand: {
  loaderEyebrow: "You received an invitation",
  loaderMessage: "Opening your invitation..."
}
```

Turn it on or off with:

```js
visibility: {
  loadingScreen: true
}
```

It displays for about 1 second before the main invitation appears.

### 6. Add or remove page sections easily

Open `config.js` and edit:

```js
sections: {
  hero: true,
  intro: true,
  story: true,
  details: true,
  gallery: true,
  music: true,
  rsvp: true,
  closing: true
}
```

Change any section to `false` to hide it completely.

Examples:

- Disable RSVP: `rsvp: false`
- Disable music: `music: false`
- Bring them back later by switching to `true`

### 7. Add or remove sub-blocks and decorative elements

Open `config.js` and edit:

```js
visibility: {
  loadingScreen: true,
  backgroundDecor: true,
  floatingAudioToggle: true,
  heroBouquet: true,
  introBouquet: true,
  ringMark: true,
  musicOrnament: true,
  heroMeta: true,
  heroPrimaryCta: true,
  heroSecondaryCta: true,
  messageCard: true,
  detailsCeremony: true,
  detailsCelebration: true,
  detailsDressCode: true,
  musicPlayer: true,
  musicTrackMeta: true,
  musicProgress: true,
  rsvpSecondaryAction: true,
  gallerySection: true,
  closingImage: true
}
```

Examples:

- Hide the full background flowers and petals: `backgroundDecor: false`
- Hide the floating sound button: `floatingAudioToggle: false`
- Hide the rings near the hero image: `ringMark: false`
- Hide the second hero button: `heroSecondaryCta: false`
- Hide only the dress code card: `detailsDressCode: false`
- Hide the entire music player: `musicPlayer: false`
- Hide only the song title and artist text: `musicTrackMeta: false`
- Hide only the player progress bar and times: `musicProgress: false`
- Hide only the second RSVP button: `rsvpSecondaryAction: false`

### 8. Add event images

Put your images inside:

- `assets/images/hero-main.svg` or replace with `hero-main.jpg`
- `assets/images/gallery-01.svg` or replace with `gallery-01.jpg`
- `assets/images/gallery-02.svg` or replace with `gallery-02.jpg`
- `assets/images/gallery-03.svg` or replace with `gallery-03.jpg`
- `assets/images/closing-photo.svg` or replace with `closing-photo.jpg`

Then confirm the paths in `config.js`:

```js
assets: {
  heroImage: "assets/images/hero-main.svg",
  closingImage: "assets/images/closing-photo.svg"
}
```

And gallery items:

```js
gallery: {
  items: [
    { label: "Hero photo", src: "assets/images/hero-main.svg", ratio: "portrait", enabled: true },
    { label: "Couple photo", src: "assets/images/gallery-01.svg", ratio: "square", enabled: true }
  ]
}
```

If an image path is empty, the page will show a soft placeholder label instead.
If you want to hide a single gallery image without deleting it, change its `enabled` value to `false`.
This is the easiest way to support 1 photo, 2 photos, or more without forcing a fixed count.

The shipped version already includes soft placeholder SVG artwork, so the page still looks polished before real client images are added.

### 9. Add music

Put your audio file inside:

- `assets/audio/song.mp3`

Then update `config.js`:

```js
music: {
  trackTitle: "Your song title",
  trackArtist: "Artist name",
  src: "assets/audio/song.mp3"
}
```

If `src` is empty, the music controls stay visible as a template, but playback is disabled.

### 10. Change button links

Open `config.js` and edit:

- `brand.primaryCtaUrl`
- `brand.secondaryCtaUrl`
- `rsvp.primaryUrl`
- `rsvp.secondaryUrl`
- `event.mapUrl`

These can point to RSVP forms, WhatsApp, Google Maps, or any external page.

## Phone Compatibility

This first iteration is built mobile-first in behavior and tested in styling for:

- Small phone screens
- Larger phones
- Tablets
- Desktop browsers

The layout stacks vertically on smaller screens, buttons become full-width, and the spacing scales down for handheld devices.

## Scroll Animation

Soft reveal animations are handled in `app.js` with `IntersectionObserver`.

If you want to adjust animation timing, open `styles.css` and edit:

```css
.reveal {
  transition: opacity 700ms ease, transform 700ms ease;
}
```

## How to Use

1. Open `invitation-site/index.html` in a browser.
2. Edit `config.js` for the client names, event copy, colors, fonts, section toggles, images, and music.
3. Replace the image and audio assets with the client content.
4. Keep reusing the same template for future events.

## Notes

- This version is intentionally generic and reusable.
- The structure is different from the reference and not copied from it.
- The music section follows the same soft direction as your inspiration image, but with a new layout and styling.
- The decorative flowers, petals, rings, and music ornaments are visual layers that can be switched on or off from `config.js`.
