# 🏀 NBA Who Would Win? 🏀

Pick two NBA legends, choose the setting, and settle the GOAT debate — with a full play-by-play, a narrative breakdown, and a canvas illustration of the final moment.

Same matchup + same setting = same winner every time. Deterministic and reproducible.

## How to Play

No install needed! Just open the file:

```bash
open index.html
```

Or double-click `index.html` in Finder, or drag it into any browser.

1. Pick **Player One**
2. Pick **Player Two**
3. Pick the **Setting** (Playoffs, Street Ball, 3-on-3, or Prime Years)
4. Press **Run It** (or **Random Matchup** for a surprise)
5. Read the play-by-play and the full story!

## The Players

| Player | ❤️ HP | 🔥 Scoring | 🛡️ Defense | ⚡ Speed | 🔋 Stamina | Type | 🧠 BBIQ | Signature Move |
|---|---|---|---|---|---|---|---|---|
| 🐐 Michael Jordan | 92 | 98 | 85 | 94 | 90 | All-Around | 96 | **Fadeaway** |
| 👑 LeBron James | 98 | 92 | 80 | 88 | 96 | All-Around | 95 | **The Freight Train** |
| 🎯 Stephen Curry | 72 | 96 | 55 | 88 | 80 | Sharpshooter | 90 | **Deep Range Bomb** |
| 🦍 Shaquille O'Neal | 100 | 90 | 82 | 60 | 70 | Big Man | 68 | **Shaq Attack** |
| 🐍 Kobe Bryant | 88 | 95 | 82 | 90 | 88 | All-Around | 92 | **Mamba Mentality** |
| 🦌 Giannis Antetokounmpo | 95 | 88 | 78 | 92 | 90 | All-Around | 72 | **Euro Step Slam** |
| 💯 Wilt Chamberlain | 100 | 94 | 75 | 78 | 95 | Big Man | 70 | **100-Point Explosion** |
| ✨ Magic Johnson | 85 | 82 | 65 | 80 | 78 | All-Around | 98 | **Showtime No-Look** |
| 🐦 Larry Bird | 86 | 90 | 72 | 68 | 82 | Sharpshooter | 97 | **Trash Talk Triple** |
| 🔫 Kevin Durant | 82 | 95 | 68 | 86 | 80 | Sharpshooter | 85 | **7-Foot Pullup** |
| ⛓️ Allen Iverson | 65 | 88 | 50 | 97 | 72 | All-Around | 75 | **Killer Crossover** |
| 🕌 Hakeem Olajuwon | 92 | 86 | 90 | 72 | 84 | Big Man | 88 | **Dream Shake** |
| 🏦 Tim Duncan | 94 | 82 | 92 | 62 | 90 | Big Man | 94 | **Bank Shot** |

## Settings

### 🏆 Playoffs
- Clutch players thrive — Jordan, Kobe, LeBron, Duncan get big boosts
- Playoff pressure slightly nerfs inconsistent shooters
- Defense intensifies — big men anchor the paint

### 🏀 Street Ball
- Iverson and Curry OWN the streets — big boosts to speed and scoring
- Flashy playmakers like Magic thrive on the blacktop
- Big men struggle — no refs, no structure, all handles

### 🔥 3-on-3
- Half-court intensity — speed and stamina are king
- Shooters eat — more space to operate
- Traditional bigs get gassed fast

### ⭐ Prime Years
- Every player gets their peak-era boost
- Prime Shaq is the most dominant force in basketball history
- Jordan's '91, LeBron's '13, Kobe's '06 — those versions show up

## File Structure

```
Who-Would-Win/
├── index.html           Main page
├── styles.css           Dark navy + orange NBA broadcast styling
├── js/
│   ├── data.js          Player stats + setting rules
│   ├── simulation.js    The battle engine (figures out who wins)
│   ├── story.js         Writes a narrative breakdown of the game
│   ├── illustration.js  Draws a canvas scene of the final moment
│   └── app.js           Connects everything together
└── README.md            This file!
```

## Adding New Players

Add an entry to `ANIMALS` in `js/data.js`:

```js
newPlayer: {
    id: "newPlayer",
    name: "Display Name",
    emoji: "🏀",
    hp: 80, atk: 85, def: 70, spd: 82, sta: 78,
    domain: "allround",  // or "shooter" or "bigman"
    int: 85,
    special: {
        name: "Signature Move",
        desc: "What the special move does.",
        cooldown: 3,
        multiplier: 1.7,
    },
    lore: "A sentence about this player's legacy.",
},
```

Then add a `case "newPlayer":` block in `simulation.js > executeSpecial()`, and jersey colors in `illustration.js > getJerseyColor()`.

## Adding New Settings

Add an entry to `ENVIRONMENTS` in `js/data.js`:

```js
newSetting: {
    name: "Setting Name",
    emoji: "🏟️",
    base: {
        allround: { atk: 1.05 },
        shooter:  { atk: 1.10 },
        bigman:   { def: 1.08 },
    },
    overrides: {
        jordan: { atk: 1.15 },
    },
    rules: [
        "🏀 Rule description for the setting",
    ],
},
```

Then add a drawing function in `illustration.js` and scene-setting text in `story.js > ENV_INTROS`.
