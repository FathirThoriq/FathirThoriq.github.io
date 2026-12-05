# Morioh card menu

## Owner's direction
Diamond is Unbreakable, Yoshikage Kira and Killer Queen. Existing internet media only; never generate character artwork, animation, video or audio. Remove the framed Character File and long introductory hero. The first visit plays an existing Killer Queen animation, then goes directly to four playing-card menu controls. When the cursor approaches a card, Killer Queen's head peeks from behind it.

## Layout
- Compact header, short menu heading, four ivory menu cards, dark Killer Queen silhouette, and diagonal police tape with standard card suit glyphs.
- On desktop the card hand fits within the first viewport after the intro. Mobile uses a two-column hand without a separate hero or portrait.
- Suits identify About, Projects, Skills and Contact; each opens a keyboard-accessible native dialog. All five projects and existing profile copy are retained.
- Card selection uses subtle lift/rotation and opacity changes, not generated artwork. A downloaded PNG supplies both the silhouette and CSS-clipped head viewport. No modified/exported character file is produced.
- No Character File portrait, Stand reveal button, long hero copy or redundant scroll-to-menu step remains.

## Opening animation
- The downloaded Killer Queen eye-opening GIF plays directly; it is not recreated or synthesized.
- Enter the menu after approximately one 2340 ms loop, starting only when the image has loaded.
- Explicit Skip, Escape, Replay, immediate error fallback and a seven-second network watchdog keep the page usable.
- Reduced-motion skips autoplay. Visitors may explicitly replay the internet clip.
- The rest of the page is inert during the intro. On entry, focus moves to the menu heading without scroll; keyboard users can Tab into the cards.
- No fake percentage or artificial asset-loading claims.

## Proximity interaction
- Pointer distance to the nearest card is computed once per animation frame during movement.
- Within 85 CSS pixels, the closest card lifts and exposes the existing Killer Queen head image; on retreat it hides again.
- Hover and keyboard focus also expose the head. Touch users can activate cards without needing hover.
- No cursor-following canvas, generated SVG, custom character drawing or synthetic audio.

## Media and rights
See assets/SOURCES.md for source-page URLs, direct URLs, original file checksums and usage limitations. Images and anime GIF remain copyrighted, not open-licensed. Attribution is not permission. The framed Kira key visual has been removed from this revision.

## Verification
Browser tests cover the real GIF load and timed entry, skip and replay, image-failure fallback, proximity before hover and retreat, keyboard/dialog behavior, five projects, mobile overflow and reduced motion. The existing public index.html and finale files remain unchanged; preview.html is the review target.
