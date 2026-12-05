# Morioh card menu

## Owner's direction
Bites The Dust, Yoshikage Kira and Killer Queen. Existing internet media only; never generate character artwork, animation, video or audio. Remove the framed Character File and long introductory hero. The first visit plays an existing Killer Queen animation, then goes directly to four playing-card menu controls. When the cursor approaches a card, Killer Queen's head peeks from behind it.

## Layout
- Compact header, short menu heading, four downloaded traditional playing-card faces, dark Killer Queen silhouette, and diagonal police tape with standard card suit glyphs.
- Ace of spades, king of hearts, queen of clubs and jack of diamonds use intact public-domain/CC0 artwork from AustinGabriel. Plum caption bands and a Bites The Dust corner seal are interface typography, not newly drawn artwork.
- All former series-title text is removed from page copy, metadata, header and footer. The opening title reads BITES THE DUST.
- On desktop the card hand fits within the first viewport after the intro. Mobile uses a two-column hand without a separate hero or portrait.
- Suits identify About, Projects, Skills and Contact; each opens a keyboard-accessible native dialog. All five projects and existing profile copy are retained.
- Card selection retains its previous cropped-head peek from the original JoJo Wiki PNG. Court-card designs, seals and explosions are unchanged.
- The separate reference image of Killer Queen with both hands emerging through an opening belongs inside the content panels, not on the cards. It sits alongside the panel heading in About, Projects, Skills and Contact; the grid reserves space so it never obscures text. Mobile scales it down. Credits remain text-only. No character file is synthesized or edited.
- No Character File portrait, Stand reveal button, long hero copy or redundant scroll-to-menu step remains.

## Opening animation
- The downloaded Killer Queen eye-opening GIF plays directly; it is not recreated or synthesized.
- Enter the menu after approximately one 2340 ms loop, starting only when the image has loaded.
- Explicit Skip, Escape, Replay, immediate error fallback and a seven-second network watchdog keep the page usable.
- Reduced-motion skips autoplay. Visitors may explicitly replay the internet clip.
- The rest of the page is inert during the intro. On entry, focus moves to the menu heading without scroll; keyboard users can Tab into the cards.
- No fake percentage or artificial asset-loading claims.

## Card click detonation
- Clicking a menu card displays an existing transparent explosion GIF downloaded from Tenor; its Killer Queen head is also revealed. No particles, flames or animation frames are drawn or generated.
- After the real image loads, play a 1050 ms excerpt then open the selected file. Image error opens the file immediately; a 2200 ms watchdog keeps it usable during network stalls.
- Ignore duplicate activations until the detonation finishes. Escape cancels the pending opening and removes the effect. Reduced-motion opens the file immediately without playing the GIF.

## Proximity interaction
- Pointer distance to the nearest card is computed once per animation frame during movement.
- Within 85 CSS pixels, the closest card lifts and exposes the existing Killer Queen head image; on retreat it hides again.
- Hover and keyboard focus also expose the head. Touch users can activate cards without needing hover.
- No cursor-following canvas, generated SVG, custom character drawing or synthetic audio.

## Media and rights
See assets/SOURCES.md for source-page URLs, direct URLs, original file checksums and usage limitations. Character media and the explosion GIF remain third-party media without a confirmed open license; attribution is not permission. The downloaded court-card artwork repository publishes CC0 1.0, included in assets/cards-LICENSE.txt. The framed Kira key visual has been removed from this revision.

## Verification
Browser tests cover all four click detonations and correct destination dialogs, Escape cancellation, blocked-explosion fallback, real intro GIF load and timed entry, skip and replay, image-failure fallback, proximity before hover and retreat, keyboard/dialog behavior, five projects, mobile overflow and reduced motion. The existing public index.html and finale files remain unchanged; preview.html is the review target.
