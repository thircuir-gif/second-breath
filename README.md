# Second Breath · 第二口气

A browser game by Jeremie Thircuir, made for the artist Qi Zhuo (齐倬) after his *Bubble Game* series.

An antique breaks in its gallery. You gather molten glass, colour it, and blow the sphere that takes the place of what was lost. The finished glass glows with the rhythm of the breath you blew into it.

This is the private glass study branch. The [original online game](https://claude.ai/artifact/Fw7HTe3h8BJGVGa32GLy2h) is a separate build.

When the finished work appears, choose **Inspect glass** to see how the glass meets the stone. Drag or use the left and right arrows to turn. Choose **Next detail** for another glass part and **Full sculpture** to return. The artist’s breath survives as a line and a glow. See [the studio notes](GLASS-ROADMAP.md) for offline packaging and tests.

## Run it

Open `index.html` in a current browser, or serve the folder with any static web server. There is nothing to build. The page loads Three.js from jsDelivr and its typefaces from Google Fonts, so it needs a connection the first time.

- Fifteen antiques, all from real 3D scans, thinned down for the browser
- Mouse, touch and keyboard; phone and desktop; English and Chinese
- Progress is kept in the browser (`localStorage`). Nothing is sent anywhere

## Files

- `index.html`: the whole game
- `scans/` contains the compressed geometry for each antique. The accompanying `occlusion.js` stores one byte of ambient occlusion per vertex. Run `node tools/bake-occlusion.cjs` after changing a mesh to regenerate these values from 128 directions.

## Credits and licences

The breakage in the game is fiction. The originals are unharmed.

| File in `scans/` | Object | Source | Licence |
|---|---|---|---|
| `column.js` | Hermanubis, Vatican Museums | [Three D Scans](https://threedscans.com/vatican-museums/hermanubis/) | Free archive, no formal licence stated |
| `stele.js` | Plaster Cast of a Gatekeeper of the Temple of Lolei, Musée Guimet | [Three D Scans](https://threedscans.com/uncategorized/2226/) | Free archive, no formal licence stated |
| `crossed.js` | Buddha draped in robes portraying the Realms of Desire | [F1923.15](https://asia.si.edu/object/F1923.15/) | CC0 |
| `enfant.js` | Enfant au Chien, Musée de la Romanité, Nîmes | [Three D Scans](https://threedscans.com/musee-de-la-romanite/enfant-au-chien/) | Free archive, no formal licence stated |
| `siren.js` | Siren, National Archaeological Museum, Athens | [Three D Scans](https://threedscans.com/uncategorized/siren/) | Free archive, no formal licence stated |
| `panbacchus.js` | Pan and Bacchus, Musée de la Romanité, Nîmes | [Three D Scans](https://threedscans.com/uncategorized/pan-and-bacchus/) | Free archive, no formal licence stated |
| `pan.js` | Pan, Heraklion Archaeological Museum | [Three D Scans](https://threedscans.com/uncategorized/pan/) | Free archive, no formal licence stated |
| `penelope.js` | Penelope, Institut für Klassische Archäologie, Vienna | [Three D Scans](https://threedscans.com/vienna/penelope/) | Free archive, no formal licence stated |
| `aion.js` | Aion, Louvre | [Three D Scans](https://threedscans.com/uncategorized/aion/) | Free archive, no formal licence stated |
| `amitabha.js` | Amitabha Buddha at The British Museum, Scan the World | [Zenodo 21172028](https://zenodo.org/records/21172028) | CC BY-NC-SA 4.0 |
| `rombodhi.js` | Bodhisattva at The Royal Ontario Museum, Scan the World | [Zenodo 21647630](https://zenodo.org/records/21647630) | CC BY-NC-SA 4.0 |
| `lion.js` | Guardian Lion, Northern Qi Dynasty, at the Metropolitan Museum of Art, Scan the World | [Zenodo 21646444](https://zenodo.org/records/21646444) | CC BY-NC-SA 4.0 |
| `clevstele.js` | Stele with Shakyamuni and Maitreya, Cleveland Museum of Art, photogrammetry by Thomas Flynn | [1993.108](https://clevelandart.org/art/1993.108) | CC0 |
| `dragonguanyin.js` | Guanyin on a Dragon Throne at The Royal Ontario Museum, Scan the World | [Zenodo 20208105](https://zenodo.org/records/20208105) | CC BY-NC-SA 4.0 |
| `monster.js` | Kneeling winged monster | [F1916.345](https://asia.si.edu/object/F1916.345/) | CC0 |

Every scan was simplified and cut into parts for the game. Its derived occlusion data has the same credit and terms as the corresponding scan. The files marked [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) are adaptations, shared under the same licence, for **non-commercial use only**, with credit to Scan the World. The Three D Scans files come from the [Three D Scans](https://threedscans.com/) archive, which offers them as free scans.

Three.js is under the MIT licence. Cormorant, Karla and Noto Serif SC are under the SIL Open Font License.

The game's own code and design: Copyright © 2026 Jeremie Thircuir. All rights reserved. See [LICENSE](LICENSE).
