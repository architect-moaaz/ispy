# Operative models (Meshy image-to-3D, 2026-11-13)

Ten textured A-pose operatives generated on meshy.ai (Meshy 7.1, Ultra 2K, 2K textures, Private license).
`m1` and `f1` come from Moaaz's reference render; the other eight come from the matching concept sheets here.

| file | who |
|---|---|
| m1-reference-hooded-coat | reference male: hooded long coat, armored suit |
| m2-lean-hooded-coat | lean dark-skinned operative, hooded long coat |
| m3-brawler-bomber | bearded brawler, cropped bomber, harness |
| m4-slim-bodysuit | slim East Asian operative, seamed bodysuit, short hooded shell |
| m5-veteran-trench | silver-haired veteran, open leather trench, scarf |
| f1-reference-tactical-suit | reference female: armored tactical suit |
| f2-hooded-coat | hooded long coat cinched at the waist |
| f3-braid-moto-harness | braided operative, moto jacket, harness |
| f4-runner-vest | runner build, sleeveless armored vest |
| f5-platinum-asym-coat | platinum bob, long asymmetric coat |

These are source assets: 0.7–1.0M triangles each, 27–66 MB, unrigged. They are NOT bundled in the app and
are git-ignored. Before use in the street view each needs a low-poly remesh and auto-rig (Meshy Animate tab),
then the operative loader has to be adapted from the Quaternius skeleton to Meshy's.

## Wardrobe sets (concept sheets only, 2026-11-26)

Two further sets of A-pose concept sheets in the same studio lighting, not yet run through Meshy
(account was at 239 credits; Standard + texture + A-pose costs 30 per model):

- `civilian/` — operatives dressed as ordinary people: cm1 commuter hoodie, cm2 office lanyard,
  cm3 kurta, cm4 delivery rider, cm5 retiree cardigan; cf1 jogger, cf2 blazer businesswoman,
  cf3 salwar kameez, cf4 student denim + backpack, cf5 camel trench coat.
- `vice/` — Vice City streetwear: vm1 tropical shirt + linen, vm2 jersey + bucket hat, vm3 pink
  linen blazer, vm4 leather biker + neon tee, vm5 satin bomber + track pants; vf1 crop top + denim
  shorts + tropical shirt, vf2 hot pink satin blazer, vf3 neon racing jacket + cycling shorts,
  vf4 studded leather + red mini dress, vf5 velour tracksuit.

Each folder has a `contact-sheet.jpg`.

### Vice set: seven generated (2026-11-26, Standard resolution, 2K textures, A-pose, unrigged)

`vice/vm1-tropical-linen.glb`, `vm2-jersey-bucket-hat.glb`, `vm4-leather-biker.glb`, `vm5-satin-bomber.glb`,
`vf1-croptop-tropical.glb`, `vf2-pink-blazer.glb`, `vf4-studded-leather-red-dress.glb`.
Still to generate when credits allow: vm3 pink linen blazer, vf3 neon racing jacket, vf5 velour tracksuit,
and the whole civilian set. Account balance after this run: 29 credits.
