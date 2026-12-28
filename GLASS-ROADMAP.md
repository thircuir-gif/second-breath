# Second Breath · A studio review

*For Jérémie Thircuir, after Qi Zhuo’s Bubble Game*  
*Comparison with the original game at 598f05d · 28 December 2026*

**The test I would use.** Give two people the same antique and the same quantity of ruby glass. One keeps the pipe turning. The other pauses twice. When the pieces are cold, can you tell which is which just by walking around them?

Start with **Hermanubis**. A single ruby head against pale marble exposes the quality of the glass, the seam and the player’s touch. Then try **Child with a dog** to check an opaque supporting bowl, and **The Cosmic Buddha** to see whether head, hands and base read as one intervention.

## What the first branch changes

These are working changes to test. The original game remains on main.

| Area | What changed | What still needs judgement |
| --- | --- | --- |
| Shape | The glass mesh has 112 × 68 longitudinal and profile samples on larger, capable displays and 80 × 52 otherwise. The previous setting was 72 × 46. | Inspect the contour at close range and check frame rate on a phone. |
| Memory | New saves retain the final turn phase and sag. The inset, cooling piece and gallery use the same deformation parameters. Existing saves keep their original treatment. | Hot glass and the finished object still have different base profiles. The actual mesh is rebuilt. |
| Heat and air | Separate surface and interior temperatures exchange heat. Pressure rises and falls according to bubble size. A chilled outer layer resists shaping. | Compare a brief reheat with a long one. The model compresses time and uses two temperatures for the whole gather. |
| Glass | Fine striations disturb the reflections. Variable optical thickness gives the rim and base more colour. Surface and interior heat contribute to the glow. | The optical maps approximate a wall. There is no independently simulated inner cavity. |
| Stone and light | Fine pits affect roughness and shading. Split reflections, darker panels, a stronger rim light and a patterned pool of light give the surfaces more contrast. | Verify the new shaders on a real GPU. The pool of light is a texture, not a ray-traced result. |
| Fit | The opening guide accounts for the actual size of the blown bowl. | The contact region is still estimated from a width. Some undersized bowls cannot reach the target. |

## What to improve next

The priorities below are proposals for playtesting. The game's museum accident is fictional. Decisions about Qi Zhuo’s practice and the presentation of his work belong in a conversation with him.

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
10. **Give each failure a different ending.** Let a drip stretch and fall, a thin wall open locally and a cold crack travel across the surface. Currently all three use the same 28 fragments.
11. **Make recovery a choice.** Offer one last turn, reheat or return to the bench before failure. Let players keep a slightly crooked rescue.
12. **Let the player choose the exhibited version.** Put the best technical result beside the latest one. Allow the less perfect object to stay in the room.

### Second priority · Make close-ups worth looking at

13. Build an inner surface with a real opening, a lip and a visible transition into the thick base. The current inner highlight is a scaled copy.
14. Distort the stone visible through the bubble. Test lettering, facial features and a straight plinth edge behind clear glass.
15. Move the pool of refracted light when the light or the glass moves. Let thick coloured regions tint the table.
16. Attach striations to points in the material. Let a short turn followed by a long pull stretch one streak into a recognisable line.
17. Trap small air bubbles in the wall and elongate them along the direction of work. The existing seed pattern repeats between pieces.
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
45. Load the first antique before the other fourteen. Recover from a missing scan or dropped connection without losing the current piece.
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

## Verification of the first branch

Run `node tests/breath.cjs` at the repository root. The checks cover 29 parts across 15 antiques, three gather masses and four update rates, plus the five training steps, heat exchange, old save parameters and rim targets. These are deterministic code tests. The game still needs a visual pass on the target hardware and a session with a glassblower. No live release is implied by this branch.
