CLOCKTOWER OFFLINE

Open Clocktower-Offline.html in Edge, Chrome, Firefox or Opera.
No installation, internet connection, server or Node.js is needed to play locally.
Keep a backup of this folder. Game storage belongs to your browser and file path;
use the application's save/export controls before moving it or clearing browser data.

This uses clocktower.online's actual deployed JavaScript, CSS and artwork fetched
on 1 November 2026, rather than a visual recreation. Its fonts, character images,
backgrounds and six preset custom scripts are embedded in the single HTML file.

OFFLINE LIMITS
The local grimoire and town-square tools use the original client game logic.
Internet multiplayer synchronization cannot function without the online server.
External websites, remotely hosted custom character images and arbitrary script
URLs need internet; import local script files instead. The standalone page blocks
outbound resource connections. External links still open their original websites.
No new characters or changed game rules have been added.

VALIDATION
Downloaded all 187 referenced asset paths and all six remote preset scripts.
Both embedded JavaScript bundles passed syntax compilation.
The standalone HTML has no external script or stylesheet resource tags.
Browser interaction and visual parity were NOT verified: the computer-use runtime
stopped because it could not reliably determine the active browser URL.
100% functional or visual parity is therefore not claimed.

SOURCE AND CREDITS
Original author: Steffen Baumgart; https://github.com/bra1n/townsquare
Upstream source snapshot: 1eb085b7825c5f40073c1961ac301e7c07af5071 (main).
The complete 277-file upstream source snapshot is included in source/.
Software license: GNU GPL version 3; see LICENSE and source/LICENSE.
See UPSTREAM-README.md for the original artwork, fonts and game acknowledgements.
Blood on the Clocktower belongs to Steven Medway and The Pandemonium Institute.
This is an unofficial personal offline package, not an official game release.

Offline packaging modifications, 1 November 2026:
- Cached the original production assets without redesigning the game interface.
- Replaced the Google Fonts request with the locally cached original font.
- Replaced six preset script URLs with local copies.
- Embedded assets and scripts and removed Webpack's root-path prefix in the
  standalone output; added a policy blocking external resource connections.
Packaging code is in build-offline.cjs, supplied under GPL-3.0.
The mirrored multi-file site is retained alongside the standalone file.
To rebuild the standalone file with Node.js: node build-offline.cjs
