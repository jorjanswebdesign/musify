# Musify Auto — Architecture & Design

## Design Movement

**Midnight broadcast / editorial short-form video**: cinematic black surfaces, warm electric accents, and compact editorial labels make the feed feel like a curated channel rather than an endless content dump.

## Core Principles

- **Video is the canvas:** the viewport belongs to the clip, with controls and context layered onto it.
- **Signal over chrome:** UI uses sparse, high-contrast labels and a single warm accent for focus.
- **Thumb-first interaction:** controls are large enough for one-handed use and sit in predictable edge rails.
- **Curated energy:** the feed feels selected, with collection labels and intentional metadata hierarchy.

## Color Philosophy

Near-black surfaces keep attention on the media and make the page feel native to a phone at night. Soft white text handles hierarchy; electric coral-orange is reserved for active states, the playhead, and the Musify mark so the brand reads instantly without competing with the video.

## Layout Paradigm

A scroll-snap column of full-height video stages on mobile becomes a centered, phone-like stage with a quiet side rail on desktop. The information architecture stays vertical and gesture-led rather than becoming a grid.

## Signature Elements

- A small coral “signal” mark formed from three rising bars.
- Frosted-glass metadata chips and control discs that feel embedded in the video.
- A thin coral progress line at the bottom edge of each stage.

## Interaction Philosophy

Interactions are immediate and local: tapping the media toggles playback, action buttons update count and color, and navigation tabs update their active state without disrupting the feed. Hover states on desktop are subtle; mobile touch targets stay generous.

## Animation

Use short 180–240ms ease-out transitions for buttons and metadata. Video stages enter with a gentle opacity/translate shift. Avoid decorative motion that competes with the clip. The progress line should move continuously while playing.

## Typography System

Use the system stack for fast, native rendering. Titles are bold and tight at 17–19px; labels are uppercase, letter-spaced 10–11px; descriptions are 13–14px with relaxed line-height. The wordmark is a compact bold lowercase treatment with the signal mark as its visual anchor.

## Brand Essence

A cinematic pocket channel for discovering the most replayable moments in the Musify collection. **Curated, electric, intimate.**

## Brand Voice

- “A new cut for your commute.”
- “Keep scrolling. The next signal is yours.”

## Wordmark & Logo

The logo is a lowercase `musify` wordmark paired with a three-bar signal glyph, suggesting both music equalizer bars and an active broadcast.

## Signature Brand Color

`#ff6b4a` — Signal Coral.

## Frontend Architecture

A small Vite + React single-page app. `src/main.jsx` owns the feed catalog, playback visibility, action state, and navigation; `src/styles.css` owns responsive composition and interaction states. The catalog is fetched from the repository’s raw `videos.json` on load and every five minutes, while media points at raw GitHub MP4 files so no backend or database is needed for the initial experience. Vercel serves the generated `dist` directory as a static Vite deployment.
