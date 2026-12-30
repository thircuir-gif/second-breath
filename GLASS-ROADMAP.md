# Second Breath · A studio review

*For Jérémie Thircuir, after Qi Zhuo’s Bubble Game*  
*Comparison with the original game at 598f05d · 28 December 2026*

**The test I would use.** Give two people the same antique and the same quantity of ruby glass. One keeps the pipe turning. The other pauses twice. When the pieces are cold, can you tell which is which just by walking around them?

Start with **Hermanubis**. A single ruby head against pale marble exposes the quality of the glass, the seam and the player’s touch. Then try **Child with a dog** to check an opaque supporting bowl, and **The Cosmic Buddha** to see whether head, hands and base read as one intervention.

## Placing the cooled head · 30 December 2026

Once the head has cooled in the annealer, it hangs just above the neck. Turn the sculpture to inspect the fit. Choose **Place the head** to lower it into position. The camera pulls back to show the join before work continues on another part or the finished piece enters the gallery.

Breath still shapes the hot glass. The finished glass stays still, even on earlier saves. The gallery and catalogue cards no longer show a waveform, and the game no longer records or replays a breath.

Desktop and phone simulations cover all 16 sculptures, the 32 glass joins, touch and keyboard placement, English and Chinese controls, and returning to saved pieces.

## Supporting the blow · 30 December 2026

Jérémie asked about support while blowing. Heavy gathers now use a separate yoke in the aisle. Its roller head pivots as Qi Zhuo lifts the mouthpiece, so the glass dips and the caliper follows it. He lifts clear before walking or transferring. The furnace bearings and finishing bench keep their own jobs. The colour table moved closer to the jars to leave a clear path.

The game chooses once per gather at 400 cm³ of glass, using the volume as a proxy for weight. This is a gameplay setting. The new stand and movement are original interpretations. Hot Glass Alley's [Glassipedia](https://www.hotglassalley.com/s/glassipedia-hot-glass-alley.pdf) describes bench rollers and furnace yokes. The geometry controls contact and turning. The game does not calculate forces on the hands.

Desktop and phone simulations checked two loads of the same bowl, both roller contacts, breath timing, reversals at 20, 60 and 120 Hz, the 13 bases and all 16 reveals. Browser checks compared a light head with a heavy base and the workshop and side views at phone width. Can a player see when the pipe is ready for the next breath with the captions hidden?

## The finishing bench · 30 December 2026

Jérémie asked for better support at crack-off and a separate marver away from the colours. The frit and its dust stay on the bench by the jars. The clean rolling plate sits across the aisle. The camera follows the glass to the active table.

At crack-off the view cuts to a bench where the pipe settles onto rollers. A second supported iron takes a bowl. For a head or hand, a padded cradle rises to meet the low spots of the actual glass before the tap. The hand-off is timed automatically. The stands and cradle are original models made for the game. The movement uses geometric contact. Fracture and pad compression are approximations.

Desktop and phone simulations checked the two surfaces, contact before and after the tap, Practice, the 13 bases and all 16 reveals. Browser checks covered both releases, colour pickup and rolling at desktop width, plus the bowl transfer and marver at 390 × 844. The next playtest question is whether the pause lets a player see what takes the weight with the captions hidden.

## The full collection · 30 December 2026

Jérémie approved the revised Guanyin fit and asked to carry it through the game. All 13 sculptures that take a glass base now share the timing decision. Each opening follows its own scan. The lion, Siren and child shift over the bowl to centre their asymmetric footprints. The scale of the stone stays fixed. A small gather spreads low. Necks and wrists keep their original centres where the glass reaches the stone. Smaller or tilted orbs move just far enough to close a gap.

The full game opens on the title screen. In the gallery, **Try the fit** opens a prepared study and the menu switches between all 13 bases. It shows completed heads and hands. A real run still asks the player to blow those parts. The existing scans and credits are unchanged. Earlier saves use the new fitting geometry when shown.

Automated scene checks cover two gather sizes and three landings per base on simulated desktop and phone layouts. They check the rolled lip, plinth, annealing, subsequent parts, saved display and legacy records. `node tests/joins.cjs desktop` and `node tests/joins.cjs phone` each compare 532 neck and wrist placements with actual scan triangles. Browser checks included the lion, Child with a dog and the Cosmic Buddha. On a physical phone, does turning the largest bowl still feel responsive during settling?

## Guanyin · The projecting corners · 30 December 2026

Jérémie found that every fit left stone outside the bubble. The old opening reached 1.66 scene units from the centre. A corner of the scanned throne reaches 2.55. Changing the time of the landing could never clear that corner.

Keep the scan at its original scale. The target bubble is now 42 cm across. Its rolled opening follows the outline of the lower stone. A small gather spreads into a shallower bowl. Hot glass still settles farther and spreads more than firm glass. The same fitted geometry appears in the study, the finished work and the gallery, including when reopening an older Guanyin. The fit is a visual approximation.

The scene tests project the lower scan against both rings of the lip on a small gather and across early, middle and late landings. A separate sweep checked 192 combinations at each mesh resolution. In the browser, rotate the firm landing, try again immediately, then alternate the two fits at the same angle. The dark edge of the rock should remain visible through the green glass.

## Ninth pass · When glass meets stone · 30 December 2026

The fitting study opens at `index.html#glass-and-stone`. The regular route is sculpture No. 5. The ROM scan and its existing attribution remain in the game. No new third-party materials were added.

The artist describes the importance of timing in [the ACA Project interview](https://aca-project.fr/portfolio/zhuo-qi-artist/). [Fondation Martell](https://www.fondationdentreprisemartell.com/portfolio/zhuo-qi-jean-charles-miot/) records his collaboration with Jean-Charles Miot. Lowering this particular sculpture onto glass is our interpretation. Its underside defines angular regions of contact. Elapsed cooling, wall thickness and the blown profile determine how much the loaded rim settles and the shoulder widens. The deformation is a visual approximation. A single number records the depth alongside the glass memory. Older saves preserve their earlier shapes.

The shop now waits for a lip seal before admitting air. Steel can chill a stationary wall. Straightening follows distance rolled. A contact at the frit table picks up grains, and the second iron supports the bowl before release. Compare the [Jamestowne rolling example](https://www.nps.gov/jame/the-glassblowing-process-at-the-historic-jamestowne-glasshouse.htm) and [Corning vessel transfer](https://renvenetian.cmog.org/files/goblet-making-blowpipe). A gallery work without a breath trace remains still.

The desktop and phone scene tests check transit taps, contact at three update rates, rolling, two irons, small rims, switching languages, comparing takes and reloading the same imprint. Browser checks include the workshop transfer and early and late landings. Physical phone performance and feedback from the artist and a practising glassblower remain open. Ask whether the first point of contact looks convincing when the figure turns.

## Eighth pass · Inside the rim

The inner wall of an open vessel now carries the glass recipe and local wall thickness around the rolled lip. This replaces the white highlight layer that let the gallery show through untinted. Closed spheres retain their internal reflections. Compare the Cosmic Buddha’s amber rim in profile and from above, then try a cobalt base.

The title has four actions. All sixteen works are available through the gallery. The browser check covered the amber and cobalt interiors, and the shell tests check colour continuity at both lathe resolutions.

## Seventh pass · The Stargazer

The Stargazer appears as sculpture 16 in the regular gallery. The other 15 retain their order and identifiers. Practising from the gallery returns to the selected object.

The revised glassblower has a tapered shirt, a straighter posture and softer shading on the cheeks. The figure is a procedural interpretation. No reference portraits are embedded.

The [Cleveland Museum of Art’s open-access views of 1993.165](https://www.clevelandart.org/art/1993.165) informed the new model. The face turns skyward before the neck breaks. Blow a small cobalt and opal sphere, then compare the resulting profile with an oversized one. Does either still seem to look up?

The automated checks cover reaching the sixteenth sculpture through the gallery in both languages. The browser review included the face and stance in the hot shop, the neck joint and the title at 375 × 667. The integration tests exercise all 16 reveals and 32 glass placements, language changes, practice return, hot-shop contacts and retries. A separate simulated save test retained 15 existing records. A physical phone and an artist review are still outstanding.

## Sixth pass · The figure in the hot shop

Start **Practice** and press **V**. Hold **Space** for a breath, release it and watch the chest settle as the weight returns to the heels. Switch back to the wide view, then hold **G** to see the glass cross the yoke. The warm streaks on the forearm and the shadows under the sleeve should move as the pipe turns.

The figure has a fuller torso, sloping shoulders and a more relaxed standing posture. Separate deformations lift the rib cage and round the upper back, leaving the shirt hem close to the hips. The print follows the cotton. The trousers have a diagonal weave and folds across the knees and cuffs. The hands curl around a clear bore for the shaft.

Look for chips at the furnace mouth, soot above it, the edge of the rolled steel table and wear along the timber bench. Daylight casts a second set of shadows across the room. The textures are generated locally at startup. The figure is an interpretation, with hand-shaped contours and procedural movement. Cloth folds respond to the pose without simulating fabric collisions.

The studio tests check material maps, the movement of the chest and hem, and clearance inside the hands. The movement tests still cover the pipe, lips, yoke and stance at three update rates. Physical phone performance remains unmeasured.

## Fifth pass · The yoke

Hold **G** in Practice and keep turning. Watch the glass clear the two bearings, then the shaft settle on them and slide through. Release **G** to withdraw. Try it again with a larger bubble and reverse halfway. The glass should clear the stand each time.

The stand is fixed to the floor. The animation calculates the pipe angle and height from the bearings and raises the tip according to the size and sag of the glass. Gathering now begins once the pipe rests on the yoke and its tip reaches the furnace. The game still uses one furnace for gathering and reheating. This is a guided movement with geometric contact. It does not model bearing forces.

## Fourth pass · The body at the bench

In **Practice**, switch to **Side view** with the button or **V**. Try a sustained breath, let the pipe settle, then try two short breaths close together. Watch the mouth, the turn of the wrists and the light on the glass. Hold **G**, then **M**, and follow the feet as the work moves between stations.

- The fingers curl around the pipe. Continuous surfaces follow the elbows and knees. The shoulders rise before the lips seal, and the cheeks respond to simulated air pressure.
- The workshop combines cool light from above with radiant heat from the furnace mouth. The marver and furnace have distinct surface wear. A separate light follows the gather.
- The gather moves to the selected pile of crushed glass. Reheating and rolling start near the furnace mouth and steel respectively. A quick release can interrupt the journey. Giving the animation time to arrive changes how long the player needs to hold the controls.
- The rig is procedural. Fast reversals can still stretch a reach slightly. The movement was not captured from the artist. A useful next reference would be one uninterrupted side view of a complete working cycle from pickup to release.

The studio test checks both grips against the shaft, lip contact at full seal, foot support, projection and travel at 20, 60 and 120 frames per second. It also covers the exchange for jacks, both rows of frit and all five practice steps. The WebGL scene was inspected in a desktop browser, including a phone-sized frame. Actual mobile hardware performance remains untested.

## Third pass · Look at the join

This pass removed puff counts and timings from the end screen. The breath trace it kept on the reveal and catalogue card was retired on 30 December.

Choose **Inspect glass** after the reveal. Drag or use the left and right arrow keys to turn the sculpture. **Next detail** moves to the other glass parts. **Full sculpture** or Escape returns to the original view. Try the Kneeling Winged Monster in profile, the rolled lip under Child with a dog and both hands of The Cosmic Buddha.

| Area | Implemented | Limits |
| --- | --- | --- |
| Hollow glass · 13, 14, 17 | A second surface follows the worked profile and local thickness. Bowls open through a rolled rim. A few stretched inclusions sit between the two surfaces and move with the material. | Refraction uses Three.js screen-space transmission. The inner reflections and small inclusions are approximations. |
| Hot glass · 1, 2, 3 | Expansion of the gather drives an estimated air cavity. The glow varies with temperature and the length of hot glass along a viewing ray. Long highlights cross the turning surface. | The optical calculation assumes a spherical shell. The underlying timing and failure thresholds are unchanged. |
| Stone and contact · 21, 22, 24 | Visibility from 128 directions is baked into the 553,824 vertices of the existing scans. Contact shading follows the glass at the head, wrists and base. The actual lowest point of each bowl rests on the plinth. The Monster uses the neck depth from its scan. | Contact shadows use approximate volumes. No new scans or invented surface markings were added. |
| Detail · 42 | The close view tracks the selected join as the piece turns. The reveal stops its automatic turn so the player can study it. | A catalogue card uses the full view. |

The automated check loads all 15 scans and inspects 31 glass parts from four angles at two viewport sizes. It checks camera placement, both languages, the plinth height and older traces. Run `node tests/shell.cjs` with Three.js 0.160.0 to check the inner surfaces and entrained bubbles. The studio check substitutes WebGL draw calls. The shaders were compiled and linked offline. Browser preview timed out. The first question on hardware is whether the seam still reads at a grazing angle in clear and opal glass.

## Second pass · The mark of a pause

Start with Hermanubis and make two ruby heads. Keep the pipe turning on the first. On the second, pause briefly while blowing and then resume turning. Look for the heavier shoulder as the piece cools. On the second reveal, switch between **Latest** and **Previous display**. Choose **Exhibit this** on the one you want to keep.

| Change | What to look for | Limits |
| --- | --- | --- |
| Heat and weight · 1, 2, 4, 5, 8 | Sixteen sectors rotate with the glass. A hot patch yields sooner. A patch resting on steel cools, flattens and thickens. A rolling pass evens out the distortion. The changing surface affects the glow. The cooled wall affects refraction, absorption and the silhouette in the room. | This is one circumferential band with a smooth falloff towards the ends. The gauge and failure thresholds still use mean values. The glass changes base profile on detachment. |
| Failure · 10 | A sagging gather necks and drops. A burst opens near the thinnest patch. A crack travels across the surface before part of the shell comes away. Reduced motion goes straight to the retry prompt. | These are animations built from the last mesh. Crack paths are stylised. |
| Exhibition · 12, 39 | Preview the latest piece, the previous display and the best score when distinct. An explicit choice changes the display. Technical records and notebook discoveries remain intact. | Only the exhibit and technical record persist. Choose before leaving the reveal. |
| Offline playtest · 46 | One HTML file contains the renderer and all 15 scans. Author credits and scan notices travel with it. | Requires WebGL. Uses system fonts. A kiosk reset and an approved-work archive remain open. |

The development branch is `studio/glass-realism`. No feedback from Qi Zhuo is recorded for this pass. The next test is whether a player can point to the shoulder formed during a pause before seeing either score.

## First pass

These are working changes to test. The original game remains on main.

| Area | What changed | What still needs judgement |
| --- | --- | --- |
| Shape | The glass mesh has 112 × 68 longitudinal and profile samples on larger, capable displays and 80 × 52 otherwise. The previous setting was 72 × 46. | Inspect the contour at close range and check frame rate on a phone. |
| Memory | New saves retain the final turn phase and sag. The inset, cooling piece and gallery use the same deformation parameters. Existing saves keep their original treatment. | Hot glass and the finished object still have different base profiles. The actual mesh is rebuilt. |
| Heat and air | Separate surface and interior temperatures exchange heat. Pressure rises and falls according to bubble size. A chilled outer layer resists shaping. | Compare a brief reheat with a long one. The model compresses time and uses two temperatures for the whole gather. |
| Glass | Fine striations disturb the reflections. Variable optical thickness gives the rim and base more colour. Surface and interior heat contribute to the glow. | The optical maps approximate a wall. There is no independently simulated inner cavity. |
| Stone and light | Fine pits affect roughness and shading. Split reflections, darker panels, a stronger rim light and a patterned pool of light give the surfaces more contrast. | Verify the new shaders on a real GPU. The pool of light is a texture, not a ray-traced result. |
| Fit | The opening guide accounts for the actual size of the blown bowl. | The contact region is still estimated from a width. Some undersized bowls cannot reach the target. |

## Original improvement list

The numbered proposals are retained for reference. The pass notes record the work done against them. The game's museum accident is fictional. Decisions about Qi Zhuo’s practice and the presentation of his work belong in a conversation with him.

### First priority · Let the player see what their hands did

1. **Track heat around the gather.** Divide it into rings and sectors. A side that spends longer facing the heat should move first on the next puff.
2. **Give the wall a local thickness.** Keep the amount of glass consistent while it stretches. Let a thin shoulder expand faster and fail before a thick base.
3. **Make the first bubble a distinct action.** Give the initial puff resistance. Show a small cavity appear and persist while the player turns.
4. **Give weight a direction.** Track the low side in world space as the pipe turns. A pause should pull one part down. Reversing should change where the next fold forms.
5. **Make contact with the steel visible.** Show a brief dark patch where the glass touches the marver. Let the player roll one side longer to correct a shoulder.
6. **Put the player in charge of reheat depth.** At the furnace mouth, choose how far to insert the gather. Rescue a stiff end without softening the entire body.
7. **Give the jacks two jobs.** Let the player choose where to grip and how quickly to open. A cold rim should resist. A hot one should flare.
8. **Keep a continuous shape through detachment.** Follow the neck, the separation mark and the lip into the cooling piece. Preserve the player's asymmetry through the profile change.
9. **Show the fit.** Place the actual footprint over the bowl from above. Reveal an unsupported edge or a pinch at the join before the player commits.
10. **Give each failure a different ending.** Let a drip stretch and fall, a thin wall open locally and a cold crack travel across the surface. The original used the same 28 fragments for all three.
11. **Make recovery a choice.** Offer one last turn, reheat or return to the bench before failure. Let players keep a slightly crooked rescue.
12. **Let the player choose the exhibited version.** Put the best technical result beside the latest one. Allow the less perfect object to stay in the room.

### Second priority · Make close-ups worth looking at

13. Build an inner surface with a real opening, a lip and a visible transition into the thick base. The first version used a scaled copy for the inner highlight.
14. Distort the stone visible through the bubble. Test lettering, facial features and a straight plinth edge behind clear glass.
15. Move the pool of refracted light when the light or the glass moves. Let thick coloured regions tint the table.
16. Attach striations to points in the material. Let a short turn followed by a long pull stretch one streak into a recognisable line.
17. Trap small air bubbles in the wall and elongate them along the direction of work. The first version repeated one seed pattern.
18. Let players roll one side through coloured frit. Preserve islands of colour, clear windows and trails as the glass expands.
19. Separate colour concentration from opacity. Three non-opal scoops currently push the recipe towards opacity. Offer deep transparent colour as a separate possibility.
20. Give opal, sandblasted and clear glass different responses to edge light. Check whether the three remain legible in greyscale.
21. Add a real contact shadow at every stone and glass junction. Look for floating edges, especially at the wrists of The Cosmic Buddha.
22. Audit all 15 scans at portrait distance. Only the Cosmic Buddha and Kneeling Winged Monster files carry embedded image textures. Prioritise the other 13 by how close the camera gets.
23. Retrieve higher-detail source versions where available and authorised. Keep a light mesh for the whole gallery and load finer faces and hands only for close views.
24. Bake fine relief, ambient occlusion and roughness from the higher-resolution surfaces. Keep reconstructed markings distinct from documented details.
25. Treat marble, plaster, limestone, sandstone and bronze separately. Compare areas of wear, the depth of pores and how edges catch a moving light.
26. Shape each fictional fracture to the particular object. A jagged granular break, a polished exterior and the smooth replacement should meet convincingly.
27. Add a low, moving reflection of the furnace to the pipe, jacks and bench. Give the steel different wear near the grip and hot end.
28. Rework hand contact, mouth position and wrist rotation. Inspect the pipe from the side and above for sliding fingers or an apparent gap at the lips.

### Third priority · Make the studio feel playable

29. Offer an uninterrupted close view of the glass, with the target and gauges hidden until requested. Keep the full workshop available for orientation.
30. Add a rehearsal bench with no score. Let players work the same gather repeatedly and isolate one gesture at a time.
31. Give the microphone a short calibration with a visible noise floor and an adjustable response. Preserve the existing silent controls and make variable pressure available without a microphone.
32. Let the player turn in both directions and sustain the motion with a drag. Give touch, keys and trackpad comparable control over acceleration.
33. Tune sound to the action. Change air resistance with pressure, rolling sound with contact and the furnace sound with insertion depth. Mirror important cues visually.
34. Offer a short replay after failure. Mark the moment a shoulder overheated or a thin spot began to spread. Restart from that decision.
35. Replace a single verdict with two readings. Explain whether the piece fits and separately describe its particular character.
36. Give antiques distinct physical problems. A heavy bowl can challenge support, paired hands can challenge visual rhyme and a narrow neck can challenge alignment.
37. Add an open commission. Show the missing part without a ghost solution. Let the player decide whether a huge clear bubble or a small dense one belongs there.
38. Make collaboration playable. Give one person the pipe and another the air. Test whether watching each other becomes part of the work.

### Fourth priority · Give the work a life after the furnace

39. Keep several takes per antique, with a recipe, breath trace and viewing angle for each. Compare them under the same lighting.
40. Make the gallery editable. Choose neighbours, intervals, plinth heights and lighting. Let a very small intervention stand beside a spectacular failure.
41. Let a visitor isolate one breath or listen to several works answering one another. Keep the breath rhythm legible even with sound off.
42. Offer a clean still, a detail of the join and a short turntable clip. Render exports at a chosen resolution independently of screen size.
43. With the artist’s permission, pair one game result with a specific *Bubble Game* work. Label the original, the museum scan, the fictional break and the player’s intervention clearly.
44. Review English and Simplified Chinese together with a glassworker. Check tool names, short prompts, failure explanations and the tone of the curator.
45. Load the first antique before the other fifteen. Recover from a missing scan or dropped connection without losing the current piece.
46. Package an offline exhibition build with local fonts and dependencies. Add a visitor reset, an idle attract loop and a separate archive for approved results.
47. Test small phones, large projections, headphones, noisy galleries, keyboard-only play, reduced motion and colour-independent cues. Keep the simulation timing consistent.
48. Add save export, import and migration checks. Verify each scan’s existing credits and permitted uses before changing the distribution of the game or any captured footage.

## How to decide whether the next version is better

| Trial | Look for |
| --- | --- |
| Same ruby recipe, three long breaths versus six short breaths | The player sees a difference in thickness and silhouette before any score appears. |
| Deliberate pause at one quarter turn | A shoulder formed by the pause remains identifiable in the cooled work and after reloading. |
| A cold roll followed by a short reheat | The player can explain which surface is ready by watching how it moves. |
| Bowl 15% below target | The guide still refers to the same stone. A poor fit can be spotted before assembly. |
| Two technically different takes | A player can keep the piece they prefer and explain their choice. |
| One phone and one exhibition screen | The same gesture has a comparable outcome and the small screen keeps the contact point visible. |

## Test notes

Run `node tests/breath.cjs` at the repository root. The checks cover 30 parts across 16 sculptures, three gather masses and four update rates, plus the five training steps, heat exchange, old save parameters and rim targets. These are deterministic code tests. The game still needs a visual pass on the target hardware and a session with a glassblower. No live release is implied by this branch.


Run `node tests/local-glass.cjs` to compare heating, steel contact, movement and saved geometry at both mesh resolutions. In one scripted trial the radial spread fell from 16.0% to 7.2% after a second of rolling. These numbers describe this model only. Run `node tests/gallery.cjs` to check both languages, earlier saves, ties, previews and exhibit selection.

For an offline build, install Three.js 0.160.0 locally and run `node tools/pack.cjs node_modules/three Second-Breath-Glass-Study.html` from the repository root. Choose a new filename for each build. To run the optional integration check with jsdom and @napi-rs/canvas installed, use `node tests/studio.cjs Second-Breath-Glass-Study.html`. Add `phone` for portrait dimensions. This loads all scans and exercises the shop, three failures, retry, cooling, exhibition and the room with the WebGL draw calls stubbed. It cannot verify the appearance of a browser frame or real touch input.
