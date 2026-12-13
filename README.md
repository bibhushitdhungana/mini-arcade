# Mini Arcade: The Old Valley

Twenty-five original browser games by Bibhushit Dhungana, set in a cartoon 3D valley of Nepal. Walk your long-haired hero in black through an old Newari town square, over prayer-flag bridges, up rice terraces and tea gardens, past a jungle, a Gorkha fort, a painters' gompa and a trekking tea house, all the way to base camp under the Himalaya. Every place has its own keeper and its own game. Five of them are big games with levels, upgrades and saved progress. Name signs, dialog boxes and the map use a retro pixel style. Each game is surrounded by its own scene with matching background sound.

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
| Old town: curd shop | Sahuji | **Juju Dhau**: stack clay pots of king curd without toppling the tower |
| Dashain field | Little Hari | **Linge Ping**: pump the bamboo swing and kick the bell |
| Potters' square | Prajapati Ba | **Clay Wheel**: shape pots on a spinning wheel to match the order |
| Weavers' hamlet | Aama Sita | **Dhaka Loom**: switch thread colours in time to weave dhaka topi patterns |
| The jungle | Guide Ramesh | **Jungle Snap**: photograph rhinos, tigers and hornbills from a jeep |

### Big games (levels, upgrades, saved progress)

| Region | Keeper | Game |
|---|---|---|
| Trek trail | Saili Didi | **Chiya Pasal**: run a tea house for 12 days, cook five dishes, buy upgrades and hire help |
| Painters' gompa | Lama Karma | **Thangka Tiles**: a 30-level match puzzle with the eight lucky symbols, specials and boosters |
| Gorkha fort | Captain Gurung | **Mountain Guardians**: tower defence against folk spirits across 5 valleys, with permanent blessings |
| Base camp | Pasang Sherpa | **Summit Fever**: bounce up 5 Himalayan peaks camp by camp, manage oxygen, buy gear |
| Tempo stand | Dai Bikram | **Tempo Rush**: a 3D drive in Kathmandu's electric tempo with passengers, missions and a garage |

## Controls in the valley

Arrow keys or WASD to walk, drag to turn the camera, mouse wheel to zoom. Enter, Space or E to play when you reach a keeper, or to use something nearby. M opens the map with fast travel, N switches day and night, J opens the journal. On phones, use the on-screen stick and the GO button.

## Things to do in the valley

Ring the temple bell, spin the prayer wheels, drink from the dhunge dhara (you run faster), feed the pigeons of the square, light nine butter lamps, greet the sacred cow, play the madal with the street musician, chat with villagers, ring the singing bowl at the stupa, fly a kite on Wind Hill, hunt for ten marigold garlands and see the valley at night with sky lanterns and fireflies. Each one earns a blessing in the journal; collect all twelve for a surprise.

If a device can't show 3D, the page offers a simple list of all games and the older 2D town (`classic.html`).

## How it's built

Plain HTML, CSS and JavaScript, no install. The 3D valley (`index.html` + `world.js`) uses [three.js](https://threejs.org) (MIT licence, in `lib/`) with toon shading and outlines. Each game lives in its own folder, so a bug in one never affects the others. `ambience.js` only decorates the area around a game; if it fails, the game still runs. High scores are saved in the browser.
