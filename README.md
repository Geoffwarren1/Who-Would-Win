# 🐾 Animal Battle! 🐾

A fun, kid-friendly animal game! Pick two animals, pick a place, and see who wins — with a silly story, a colorful picture, and a play-by-play of what happened!

Same animals + same place = same winner every time!

## How to Play

No install needed! Just open the file:

```bash
open ~/animal-battle/index.html
```

Or double-click `index.html` in Finder, or drag it into any browser.

1. Pick your **First Animal**
2. Pick your **Second Animal**
3. Pick **Where They Play** (Ocean, Desert, or Rainforest)
4. Press **Let's Go!** (or **Surprise Me!** for a random matchup)
5. Read the story and see the picture!

## The Animals

| Animal | ❤️ Hearts | 💪 Power | 🛡️ Tough | ⚡ Speed | 🔋 Energy | Home | 🧠 Smarts | Special Move |
|---|---|---|---|---|---|---|---|---|
| 🦁 Lion | 85 | 80 | 68 | 76 | 70 | Land | 62 | **Big Jump!** — Leaps high and lands with a THUMP! |
| 🐯 Bengal Tiger | 88 | 86 | 70 | 80 | 72 | Land | 70 | **Surprise Pounce!** — Sneaks up and pounces! |
| 🐋 Orca | 100 | 92 | 78 | 86 | 82 | Ocean | 90 | **Big Splash!** — Huge splash that might knock you over! |
| 🐙 Octopus | 52 | 55 | 40 | 70 | 62 | Ocean | 97 | **Ink Squirt + Tickle Hug!** — Squirts ink and tickles! |
| 🐻 Grizzly Bear | 98 | 84 | 80 | 56 | 86 | Land | 55 | **Bear Hug!** — A big fluffy bear hug! |
| 🐍 Black Mamba | 42 | 70 | 25 | 97 | 55 | Land | 50 | **Silly Slither!** — Super fast tickle boop! |

## Where They Play

### 🌊 Ocean
- Ocean animals get way stronger here!
- Land animals have a hard time swimming
- Orca's Big Splash soaks everyone!

### 🏜️ Desert
- Ocean animals are super tired here — too hot and dry!
- Land animals lose a little energy from the heat
- Black Mamba LOVES the desert!

### 🌴 Rainforest
- Land animals get a little boost — lots of places to hide!
- Bengal Tiger is the BEST here — super sneaky in the jungle!
- Really smart animals aim better here!

## File Structure

```
animal-battle/
├── index.html           Main page
├── styles.css           Bright, colorful kid-friendly styling
├── js/
│   ├── data.js          Animal stats + where-they-play rules
│   ├── simulation.js    The game engine (figures out who wins)
│   ├── story.js         Writes a fun story about the game
│   ├── illustration.js  Draws a colorful picture of the big finish
│   └── app.js           Connects everything together
└── README.md            This file!
```

## Adding New Animals

Add an entry to `ANIMALS` in `js/data.js`:

```js
newAnimal: {
    id: "newAnimal",
    name: "Display Name",
    emoji: "🦊",
    hp: 80, atk: 75, def: 60, spd: 70, sta: 65,
    domain: "land",  // or "ocean"
    int: 60,
    special: {
        name: "Cool Move!",
        desc: "What the special move does.",
        cooldown: 3,
        multiplier: 1.5,
    },
    lore: "A fun sentence about this animal!",
},
```

Then add a `case "newAnimal":` block in `simulation.js > executeSpecial()`, and a drawing function in `illustration.js`.

## Adding New Places

Add an entry to `ENVIRONMENTS` in `js/data.js`:

```js
tundra: {
    name: "Tundra",
    emoji: "🏔️",
    base: {
        ocean: { hp: 0.60, atk: 0.55, ... },
        land:  { sta: 0.85 },
    },
    overrides: {
        bear: { def: 1.15, sta: 1.10 },
    },
    rules: [
        "🐻 Bears love the cold!",
    ],
},
```

Then add a drawing function in `illustration.js` and scene-setting text in `story.js > ENV_INTROS`.
