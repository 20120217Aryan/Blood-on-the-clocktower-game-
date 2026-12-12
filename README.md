# Blood on the Clocktower — Offline Town Square

An unofficial offline edition of [Steffen Baumgart’s Town Square](https://github.com/bra1n/townsquare) for running in-person games of *Blood on the Clocktower*. The Storyteller can manage the Grimoire and Town Square on one device, even without Wi-Fi.

**[Download the offline HTML file](https://github.com/20120217Aryan/Blood-on-the-clocktower-game-/raw/refs/heads/main/Clocktower-Offline.html)** · [Download the full ZIP](https://github.com/20120217Aryan/Blood-on-the-clocktower-game-/archive/refs/heads/main.zip)

## Start a game

1. Save `Clocktower-Offline.html` to a folder you plan to keep. If you downloaded the ZIP, extract it first.
2. Open the HTML file in Chrome, Edge, Firefox, or Opera. On Windows, you can also double-click `OPEN-CLOCKTOWER.cmd` in the extracted folder.
3. Choose a bundled script or import a local script file. Keep the Grimoire screen private when assigning roles.

The standalone file includes the app, character images, backgrounds, fonts, and six preset custom scripts. You can leave the rest of the repository behind. No installation, local server, or Node.js setup is required to play.

> **Before moving the file or clearing browser data**, export your game using the app’s save controls. Saved state can depend on both the browser and the file’s location.

## What works offline

| Feature | Availability |
| --- | --- |
| Local Grimoire and Town Square | Available on the device running the file |
| Six bundled presets and local script imports | Available offline |
| Live synchronization between devices | Requires the online server |
| Remote script URLs and custom images | The standalone page blocks external resource requests. Use local scripts and bundled artwork. |

## How the offline build works

The packaging script reads the mirrored web client, replaces asset references with embedded data URLs, and inlines the stylesheets and JavaScript bundles. It also removes Webpack’s root-path prefix so the browser can load assets directly from disk. The original game rules and characters are unchanged.

To regenerate `Clocktower-Offline.html`, install [Node.js](https://nodejs.org/) and run this command from the repository root. It overwrites the existing standalone file.

```sh
node build-offline.cjs
```

| Path | Purpose |
| --- | --- |
| [`build-offline.cjs`](build-offline.cjs) | Builds the standalone page from the mirrored files |
| [`index.html`](index.html), [`js/`](js/), [`css/`](css/) | Web client used as the build input |
| [`scripts/`](scripts/) | Local copies of the six preset scripts |
| [`source/`](source/) | Upstream Town Square source snapshot |
| [`README-OFFLINE.txt`](README-OFFLINE.txt) | Packaging notes and validation details |

## Credits and license

- **Original application** — [Town Square](https://github.com/bra1n/townsquare) by Steffen Baumgart. The included [source snapshot](https://github.com/bra1n/townsquare/tree/1eb085b7825c5f40073c1961ac301e7c07af5071) accompanies the offline package dated 1 November 2026.
- **Offline packaging** — [Aryan Dahiya](https://github.com/20120217Aryan).
- **Software** — [GNU General Public License v3](LICENSE). See the [upstream acknowledgements](UPSTREAM-README.md) for artwork, font credits, and related terms.
- **Game** — *Blood on the Clocktower* belongs to Steven Medway and The Pandemonium Institute. This is an unofficial fan project.
