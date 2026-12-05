# Internet-sourced media

All character media used in this preview was downloaded from existing internet sources. No character artwork or character animation was generated, drawn, traced, or synthesized. The source files below are unchanged byte-for-byte.

## killer-queen.png — background silhouette and peeking heads

Source page: https://jojowiki.com/File:Killer_Queen_Infobox_Anime.png
Original URL: https://static.jojowiki.com/images/1/14/latest/20221020232023/Killer_Queen_Infobox_Anime.png
Size: 1113 x 1400, RGBA PNG, 1674347 bytes.
SHA-256: 157db37f3f3274fee1cdf771053aa0bbf43b609687ec52bb0320882551e9fa0e

The background uses CSS brightness/grayscale. Each peeking head is a CSS viewport onto the existing image's head area, not a newly generated or exported image. JavaScript only triggers the positioning/reveal when a pointer approaches a menu card; CSS handles position/opacity transitions of this existing image.

## killer-queen-intro.gif — opening animation

Source page: https://knowyourmeme.com/photos/1192238-jojos-bizarre-adventure
Source title: Killer Queen opens its eyes
Uploaded by: Deerjohn554 (as credited on the source page).
Original URL: https://i.kym-cdn.com/photos/images/original/001/192/238/57a.gif
Size: 500 x 270, animated GIF, 882211 bytes, 18 frames.
Duration: 2340 milliseconds per loop, measured from the original GIF frame metadata.
SHA-256: 57afe6586efbd5e1bd433f085e377cb82be094dbc3e8ffe552b040eb43e736fb

The page waits for the real image load event, plays approximately one existing GIF loop, then shows the card menu. It does not generate frames or simulate a loading percentage. Skip, Escape, replay, a load-error escape, and a seven-second network watchdog prevent an animation failure from trapping visitors. Reduced-motion visitors skip autoplay; they can explicitly request replay.

## card-explosion.gif — click detonation

Source page: https://tenor.com/view/explosion-gif-transparent-gif-26964282
Original URL: https://media.tenor.com/NJqk_2_eQ40AAAAi/explosion-gif-transparent.gif
Size: 120 x 200, transparent animated GIF, 33730 bytes, 17 frames.
SHA-256: 0236255da4bdff8fb076ae628afb44eff930b2ef80ad4cdf79e235e27c7d9e90

This is an existing pixel-art explosion sticker downloaded unchanged, not generated particles, CSS flames or a new illustration. The source page describes approximately 1.7 seconds; this rendition reports zero frame-delay metadata, so actual playback timing is browser-dependent. The UI shows an approximately 1050 ms excerpt after the real image load event, then opens the chosen file. A failed image opens the file immediately; a 2200 ms watchdog prevents a network stall. Escape cancels the pending opening, duplicate clicks are guarded, and reduced-motion opens without the animation. No open reuse license has been established for this sticker.

## Downloaded playing-card faces

Source repository: https://github.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards
Inspected revision: 3765067c32fcef42a30e87022332db729658e7cd
Repository license: CC0 1.0 Universal; full downloaded license included as assets/cards-LICENSE.txt.

These are complete, existing traditional court/ace card designs, not artwork drawn for this site. The page overlays normal text labels and a Bites The Dust seal using interface layout only. All PNG bytes are unchanged. Each PNG measures 1500 x 2100.

- card-ace-spades.png: png cards/card fronts/spades/ace of spades.png, 187899 bytes; SHA-256 94dbf283d82efd7461f77ce6fdeecb836d28a9b014426db4ab484ceaf065b873.
- card-king-hearts.png: png cards/card fronts/hearts/king of hearts.png, 916294 bytes; SHA-256 563e4e863fcc0bab5696c1ddbd803c750b5e0511a4abd5d38ff1cff47a650f9e.
- card-queen-clubs.png: png cards/card fronts/clubs/queen of clubs.png, 1022683 bytes; SHA-256 8e4caa3d88dcda5f9b79385f59057bf263a2d9651a275668ea9a64a582b4e803.
- card-jack-diamonds.png: png cards/card fronts/diamonds/jack of diamonds.png, 746673 bytes; SHA-256 467a0f3799d53f6cc21369f57ba25008d56892dfbe401eedc9b22b2fd955314d.

Direct download URL pattern used: https://raw.githubusercontent.com/AustinGabriel/Public-Domain-and-CC0-Playing-Cards/main/ followed by the URL-encoded repository path listed above. Downloaded license SHA-256: a2010f343487d3f7618affe54f789f5487602331c0a8d03f49e9a7c547cf0499.

## Removed media

The previous framed Character File portrait and assets/kira-queen.png have been removed from this revision, as requested. The downloaded mask from PNGspot was inspected but was not used or committed: the actual anime artwork from JoJo Wiki supplies the peeking heads instead.

## Rights and scope

The JoJo Wiki image page lists a Fairuse template; the GIF is a third-party anime excerpt shared on Know Your Meme. Neither source establishes a general open reuse license. Character art and animation remain copyrighted; credit records provenance, not permission. This preview is unofficial fan-themed work and is not endorsed by the rights holders. Review permission before public/commercial use. The live portfolio homepage is not changed by this preview.

Card suit glyphs, layout borders, and transitions are interface code, not generated character assets. No SVG character illustration, canvas artwork, AI image, generated video, or synthesized audio is included.
