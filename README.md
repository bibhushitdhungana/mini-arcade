# Mini Arcade: The Old Valley

Fifteen original browser games by Bibhushit Dhungana, set in a cartoon 3D valley of medieval Nepal. Walk your long-haired hero in black through an old town square, across the river, up the rice terraces and tea gardens, to a white stupa, a bee cliff, a high yak pasture and a snow peak. Every place has its own keeper and its own game. Name signs, dialog boxes and the map use a retro pixel style. Each game is surrounded by its own scene with matching background sound.

Play it: https://bibhushitdhungana.github.io/mini-arcade/

## The places

| Region | Keeper | Game |
|---|---|---|
| Old town: monastery | Lama Tenzin | **Sand Mandala**: pour coloured sand onto a spinning mandala |
| Old town: Newari bhatti | Maya Didi | **Momo Steam**: steam momos on four stoves and serve them at the golden moment |
| Old town: pagoda | Bikash | **Changa Chet**: a Dashain kite fight |
| Old town: bell pavilion | Baje Hari | **Bell Guardian**: ring the great bell in rhythm to banish spirits |
| Old town: palace gate | Guard Bhim | **Royal Mint**: stamp silver and gold coins, let the fakes pass |
| Old town: festival chariot | Kancha Dai | **Ratha Rush**: pull and balance a towering chariot through the city |
| Old town: mythical tree | Lakhey | **Lantern Tree**: lead fireflies to light the lanterns |
| Wind Hill | Pilot Sunita | **Thermal Rider**: circle in rising air with a paraglider and collect prayer flags |
| Rice terraces | Ama Laxmi | **Terrace Flow**: open and close gates so every paddy stays wet but never floods |
| Tea garden | Didi Pema | **Two Leaves & a Bud**: pick only the perfect tea sprigs |
| White stupa | Ani Dolma | **Wheel Walker**: spin prayer wheels in rhythm as you walk around the stupa |
| River ghat | Majhi Ram | **Ghat Ferry**: row passengers across a river full of logs and whirlpools |
| Bee cliff | Guru Tek | **Honey Hunter**: swing a rope ladder, smoke the bees and cut the comb |
| High pasture | Dorje | **Yak Round-Up**: herd yaks into the pen with your dog, away from the snow leopard |
| Snow peak | Sherpa Ang | **Echo Peak**: bounce your shout off the cliffs to ring every gong, without starting avalanches |

## Controls in the valley

Arrow keys or WASD to walk, drag to turn the camera, mouse wheel to zoom. Enter, Space or E to play when you reach a keeper. M opens the map, where you can fast travel to any place. On phones, use the on-screen stick and the GO button.

If a device can't show 3D, the page offers a simple list of all games and the older 2D town (`classic.html`).

## How it's built

Plain HTML, CSS and JavaScript, no install. The 3D valley (`index.html` + `world.js`) uses [three.js](https://threejs.org) (MIT licence, in `lib/`) with toon shading and outlines. Each game lives in its own folder, so a bug in one never affects the others. `ambience.js` only decorates the area around a game; if it fails, the game still runs. High scores are saved in the browser.
