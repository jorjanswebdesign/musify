# Musify Auto — Requirements

- The home experience is a dark, immersive, TikTok-style vertical video feed.
- The feed uses the public Smile-Wifi/musify-auto GitHub collection as its media source.
- Videos are browsable with vertical scroll snapping and mobile-first sizing.
- Each video supports autoplay when visible, pause/play, mute/unmute, and a progress indicator.
- Metadata overlays show title, creator, collection context, and a short description.
- A right-side action rail provides like, comment, share, and save interactions with lightweight local state.
- A persistent bottom navigation includes Home, Discover, Create, Inbox, and Profile.
- The page must remain legible and usable at narrow mobile widths and adapt gracefully to desktop widths.
- Loading and media-error states must preserve the composition instead of leaving blank content.
- The feed reads `videos.json` from the GitHub repository on load and refreshes it every five minutes, so newly uploaded MP4s appear automatically without a code update.
