# A Quiet Portfolio

## Direction supplied by the owner
A noir casino/investigation portfolio inspired by JoJo's Bizarre Adventure: Diamond is Unbreakable, with Yoshikage Kira and Killer Queen. Ink-black background, ivory playing-card navigation, muted pink/purple, pale-yellow diagonal police tape and standard card-suit glyphs. Actual downloaded internet images only. Indonesian interface with thematic English labels.

Design read: personal developer portfolio for collaborators and visitors, in a cinematic noir/card-table language. ENERGY 3 / RHYTHM 3 / MOTION 2. Anti-generic rules applied during implementation as previously selected.

## Decisions and purpose
- Ink black supports the requested hidden-Stand atmosphere; ivory cards create the navigation focal point.
- Muted pink ties the oversized headline to Kira's visual palette; pale yellow is reserved for police tape.
- Barlow Condensed gives headings the compressed urgency of a title card; DM Sans keeps Indonesian body copy readable.
- Large negative space separates identity from navigation rather than filling the hero with a generic feature grid.
- The supplied key visual stays intact in an ivory photographic frame; its original red diamond background is not recreated in CSS.
- The other downloaded image is dimmed using brightness/grayscale only; Stand reveal restores that same image's color and visibility.
- Suits are text glyphs identifying the four requested sections, not drawn illustrations or an icon pack.
- Rotated cards are real navigation controls, not decorative asset images; hover/focus straightens and lifts the selected card.
- Diagonal tape is HTML text and normal layout, using the explicitly requested police-line and suit motifs. No texture, SVG, canvas, generated photograph or procedural art is used.
- Card corners use a modest radius matching physical cards; dialogs and other controls retain square geometry.
- Shadows are limited to the framed artwork and physical card stack to communicate layering.
- Transitions communicate card selection, dialog opening and Stand state. Reduced-motion disables all transitions and animation.
- On narrow screens the character frame follows the introduction and the cards form a two-column hand with visible labels.
- Dialogs use native modal focus containment, Escape dismissal, explicit close controls and focus restoration. Without dialog support, real anchor destinations and the inline archive remain available.
- No invented statistics, testimonials, proficiency bars, video or audio. All five existing projects are preserved, including CodePlay.

## Assets and rights
The parent task supplies `assets/killer-queen.png` and `assets/kira-queen.png`, and owns `assets/SOURCES.md`. These files are not modified. Linked source credits appear in an accessible dialog. Copyrighted character imagery is not open licensed; credit is not permission. This is explicitly an unofficial fan-inspired portfolio.

## Verification scope
Implementation checks cover JavaScript syntax, anchor destinations, unique HTML IDs, five-project preservation, absence of generated graphics/audio APIs, asset existence, and unchanged main index/finale files. Parent task performs browser, viewport, keyboard and visual verification before final delivery.
