# Second Breath · 第二口气

A browser game by Jeremie Thircuir, made for the artist Qi Zhuo (齐倬) after his *Bubble Game* series.

An antique breaks in its gallery. You gather molten glass, colour it, and blow the sphere that takes the place of what was lost. Once the glass head has cooled, fit it to the stone.

This branch includes the full game and a study of how glass fits against stone.

Use **Begin** to enter the gallery. **The Stargazer** is the sixteenth sculpture, after **The Cosmic Buddha**. Choose **Read the label** for the history of the marble figure, then **Choose this one**. Aim for a five-centimetre sphere with one scoop of cobalt and one of opal. The artist figure in the hot shop is a hand-shaped interpretation of Qi Zhuo.

Choose **Practice** for a first look at the hot shop. During blowing, choose **Side view** or press **V** to see the grip, shoulders and mouth up close. The same control returns to **Workshop view**. Move the mouse or swipe to turn the pipe. Hold **Space** to blow, **G** to reheat and **M** to reach the steel table. Keep turning on the steel to straighten the glass. A stationary touch cools one side. A tap at the bench gives a short breath once the lips seal. Hold through the return from the furnace to blow as soon as the pipe is in position. Give the glass time to reach each station. The touch buttons perform the same actions.

Try **Guanyin on a dragon throne** and gather enough glass for the base. The blowpipe settles onto a separate yoke as you reach the blowing station. Watch the rollers tilt as you raise the mouthpiece in **Side view**. Keep turning. Qi Zhuo lifts the pipe clear before moving on. With a light gather, as for **Hermanubis**, he blows freehand.

The colour bench sits by the jars. The marver has its own clean steel table across the aisle. Choose **Crack off** to lower the blowpipe onto rollers. For a bowl, a second iron called a punty takes the glass back to the fire. For a head or hand, a padded cradle takes the weight before the pipe pulls away. The transfer happens automatically.

For a glass head, wait for the annealer to reach room temperature. Drag or use the left and right arrows to turn the sculpture, then tap **Place the head** or press **Enter** to lower the glass onto the neck.

When the finished work appears, choose **Inspect glass** to see how the glass meets the stone. Drag or use the left and right arrows to turn. Choose **Next detail** for another glass part and **Full sculpture** to return. See [the studio notes](GLASS-ROADMAP.md) for offline packaging and tests.

## When glass meets stone

For any sculpture with a glass base (Nos. 3–15), spread the rim with the jacks, choose **Begin cooling**, then **Lower the stone**. A hot bowl spreads as the stone settles. A cool rim holds it higher. Drag to turn the join. Use **Try again** and compare **First fit** with **Latest fit**. Choose **Keep this fit** to carry the selected profile through annealing and finish any remaining parts.

To practise with a prepared bowl, choose **Try the fit** in the gallery. Use the sculpture menu at the top to switch works. The other glass parts appear at the intended size. This preview leaves the collection alone. **Blow your own** starts the selected sculpture in the workshop. **Full game** returns to the title.

Add `#glass-and-stone` to the game URL to start with Guanyin. To package an offline copy of the full game, run `node tools/pack.cjs node_modules/three game.html` with Three.js 0.160.0 and a fresh filename. Add `--study` to start in the preview.

## Run it

Open `index.html` in a current browser, or serve the folder with any static web server. There is nothing to build. The page loads Three.js from jsDelivr and its typefaces from Google Fonts, so it needs a connection the first time.

- Sixteen sculptures, including fifteen reduced museum scans and an original model of The Stargazer
- Mouse, touch and keyboard; phone and desktop; English and Chinese
- Progress is kept in the browser (`localStorage`). Nothing is sent anywhere

## Files

- `index.html`: the whole game
- `scans/` contains the compressed geometry for each antique. The accompanying `occlusion.js` stores one byte of ambient occlusion per vertex. Run `node tools/bake-occlusion.cjs` after changing a mesh to regenerate these values from 128 directions.
- `tools/build-stargazer.cjs` generates the marble study, colours and matching neck cuts. Run it before baking occlusion if you edit the sculpture. Neither step is necessary to play.

## Credits and licences

The breakage in the game is fiction. The originals are unharmed.

| File in `scans/` | Object | Source | Licence |
|---|---|---|---|
| `stargazer.js` | Statuette of a Woman, “The Stargazer”, Western Anatolia, c. 3000 BCE | [Cleveland Museum of Art 1993.165](https://www.clevelandart.org/art/1993.165) | CC0 reference images. Original 3D reconstruction by the game team, with fictional break and glass intervention. |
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
