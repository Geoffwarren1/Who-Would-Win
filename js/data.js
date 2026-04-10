/**
 * data.js — NBA player definitions and environment modifier rules.
 *
 * NBA "WHO WOULD WIN" — v2
 * ────────────────────────
 * Stats are now NBA 2K-style ratings (0–99):
 *   scoring   🔥 — overall bucket-getting (replaces atk)
 *   shooting  🎯 — 3PT/jump shooting range
 *   defense   🛡️ — lockdown ability (replaces def)
 *   speed     ⚡ — athleticism/quickness (replaces spd)
 *   dunking   💪 — finishing at rim
 *   iq        🧠 — basketball IQ (replaces int)
 *
 * Internal simulation also uses:
 *   hp        ❤️ — durability
 *   stamina   🔋 — motor/endurance (depleted during battle)
 */

// eslint-disable-next-line no-unused-vars
const AB_DATA = (() => {
    "use strict";

    /* ──────────────────────── PLAYERS ──────────────────────── */

    const ANIMALS = {
        jordan: {
            id: "jordan", name: "Michael Jordan", emoji: "🐐",
            jersey: "23", era_tag: "90s Bulls",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Michael_Jordan_in_2014.jpg/200px-Michael_Jordan_in_2014.jpg",
            hp: 92, stamina: 90,
            scoring: 98, shooting: 88, defense: 94, speed: 92, dunking: 95, iq: 97,
            domain: "allround",
            special: {
                name: "Fadeaway",
                desc: "The most unstoppable shot in basketball history. Elevates, hangs in the air, and drains it over the defender's outstretched hand.",
                cooldown: 3, multiplier: 1.9, dizzyChance: 0.30,
            },
            lore: "His Airness. Six rings. Five MVPs. The greatest to ever do it — with a killer instinct nobody could match.",
        },
        lebron: {
            id: "lebron", name: "LeBron James", emoji: "👑",
            jersey: "23", era_tag: "King James",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/LeBron_James_crop2.jpg/200px-LeBron_James_crop2.jpg",
            hp: 98, stamina: 96,
            scoring: 96, shooting: 78, defense: 87, speed: 88, dunking: 94, iq: 98,
            domain: "allround",
            special: {
                name: "The Freight Train",
                desc: "Puts his head down and bulldozes through the lane like a runaway train. Defenders bounce off. And-one.",
                cooldown: 3, multiplier: 1.75, wobblyChance: 0.45, wobblyDmg: 7, wobblyDuration: 2,
            },
            lore: "The King. A physical freak who can play all five positions, with the vision of a point guard and the body of a linebacker.",
        },
        curry: {
            id: "curry", name: "Stephen Curry", emoji: "🎯",
            jersey: "30", era_tag: "Splash Brothers",
            photo: "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png",
            hp: 72, stamina: 80,
            scoring: 95, shooting: 99, defense: 56, speed: 87, dunking: 28, iq: 91,
            domain: "shooter",
            special: {
                name: "Deep Range Bomb",
                desc: "Pulls up from the logo — 35 feet out — and drains it with the confidence of a layup. The crowd erupts.",
                cooldown: 4, multiplier: 2.2, critBonus: 0.20,
            },
            lore: "Changed the game forever. The greatest shooter who ever lived — ranges from half court and makes it look effortless.",
        },
        shaq: {
            id: "shaq", name: "Shaquille O'Neal", emoji: "🦍",
            jersey: "34", era_tag: "Lake Show",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Shaquille_O%27Neal_2020.jpg/200px-Shaquille_O%27Neal_2020.jpg",
            hp: 100, stamina: 70,
            scoring: 90, shooting: 42, defense: 84, speed: 58, dunking: 99, iq: 70,
            domain: "bigman",
            special: {
                name: "Shaq Attack",
                desc: "Catches the entry pass, drops a thunderous step, and dunks so hard the backboard shakes. Pure dominance.",
                cooldown: 3, multiplier: 1.8, wobblyChance: 0.55, wobblyDmg: 8, wobblyDuration: 3,
            },
            lore: "The most dominant force ever. 7'1\", 325 lbs of raw power. They literally changed the rules because of him.",
        },
        kobe: {
            id: "kobe", name: "Kobe Bryant", emoji: "🐍",
            jersey: "24", era_tag: "Mamba Mentality",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Kobe_Bryant_8.jpg/200px-Kobe_Bryant_8.jpg",
            hp: 88, stamina: 88,
            scoring: 97, shooting: 87, defense: 88, speed: 87, dunking: 85, iq: 95,
            domain: "allround",
            special: {
                name: "Mamba Mentality",
                desc: "Locks in with cold-blooded focus. Triple jab-step into a turnaround baseline fadeaway. Nothing but net.",
                cooldown: 4, multiplier: 1.85, dizzyChance: 0.25,
            },
            lore: "The Black Mamba. Five rings, relentless work ethic, and a mid-range game that was pure art. Mamba forever.",
        },
        giannis: {
            id: "giannis", name: "Giannis Antetokounmpo", emoji: "🦌",
            jersey: "34", era_tag: "Greek Freak",
            photo: "https://cdn.nba.com/headshots/nba/latest/1040x760/203507.png",
            hp: 95, stamina: 90,
            scoring: 90, shooting: 58, defense: 86, speed: 92, dunking: 98, iq: 78,
            domain: "allround",
            special: {
                name: "Euro Step Slam",
                desc: "Takes off from the free-throw line with impossibly long strides. Euro step past two defenders. Thunderous dunk.",
                cooldown: 3, multiplier: 1.75, wobblyChance: 0.40, wobblyDmg: 6, wobblyDuration: 2,
            },
            lore: "The Greek Freak. Seven-foot wingspan, point guard skills, and an unstoppable drive to the basket. 2021 Finals legend.",
        },
        wilt: {
            id: "wilt", name: "Wilt Chamberlain", emoji: "💯",
            jersey: "13", era_tag: "100-Point Night",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Wilt_Chamberlain.jpg/200px-Wilt_Chamberlain.jpg",
            hp: 100, stamina: 95,
            scoring: 94, shooting: 52, defense: 82, speed: 78, dunking: 99, iq: 72,
            domain: "bigman",
            special: {
                name: "100-Point Explosion",
                desc: "Channels the ghost of that legendary night in Hershey. Every shot goes in. An avalanche of buckets that can't be stopped.",
                cooldown: 5, multiplier: 2.4, critBonus: 0.10,
            },
            lore: "The Big Dipper. 100 points in a game. 50 PPG for a season. Numbers so absurd they sound made up — but they're real.",
        },
        magic: {
            id: "magic", name: "Magic Johnson", emoji: "✨",
            jersey: "32", era_tag: "Showtime",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Magic_Johnson_2007.jpg/200px-Magic_Johnson_2007.jpg",
            hp: 85, stamina: 78,
            scoring: 87, shooting: 72, defense: 72, speed: 83, dunking: 78, iq: 99,
            domain: "allround",
            special: {
                name: "Showtime No-Look",
                desc: "Leads the fast break, freezes the defense with a no-look pass to himself off the backboard. Finishes with a baby hook.",
                cooldown: 4, multiplier: 1.6, accuracyDebuff: 0.25, inkDuration: 2,
            },
            lore: "Showtime. A 6'9\" point guard who could do everything. Five rings, three MVPs, and the most entertaining player ever.",
        },
        bird: {
            id: "bird", name: "Larry Bird", emoji: "🐦",
            jersey: "33", era_tag: "Celtics Pride",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Larry_Bird_2017.jpg/200px-Larry_Bird_2017.jpg",
            hp: 86, stamina: 82,
            scoring: 90, shooting: 96, defense: 78, speed: 68, dunking: 50, iq: 97,
            domain: "shooter",
            special: {
                name: "Trash Talk Triple",
                desc: "Tells the defender exactly where he's shooting from. Then drains it in their face. Looks at the bench and shrugs.",
                cooldown: 4, multiplier: 1.8, accuracyDebuff: 0.20, inkDuration: 2,
            },
            lore: "Larry Legend. The ultimate competitor — talked trash, then backed it up every single time. Celtic pride personified.",
        },
        durant: {
            id: "durant", name: "Kevin Durant", emoji: "🔫",
            jersey: "35", era_tag: "Slim Reaper",
            photo: "https://cdn.nba.com/headshots/nba/latest/1040x760/201142.png",
            hp: 82, stamina: 80,
            scoring: 97, shooting: 92, defense: 76, speed: 83, dunking: 82, iq: 86,
            domain: "shooter",
            special: {
                name: "7-Foot Pullup",
                desc: "Rises up to his full 7-foot frame and releases a silky-smooth mid-range jumper over the defender. Unblockable at that height.",
                cooldown: 3, multiplier: 1.85, critBonus: 0.15,
            },
            lore: "The Slim Reaper. A 7-footer who handles like a guard and shoots like a sniper. The most unguardable scorer ever.",
        },
        iverson: {
            id: "iverson", name: "Allen Iverson", emoji: "⛓️",
            jersey: "3", era_tag: "The Answer",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Allen_Iverson_2016.jpg/200px-Allen_Iverson_2016.jpg",
            hp: 65, stamina: 72,
            scoring: 94, shooting: 80, defense: 68, speed: 97, dunking: 70, iq: 80,
            domain: "allround",
            special: {
                name: "Killer Crossover",
                desc: "The crossover that broke ankles and ended careers. Sends the defender stumbling, then pulls up for the mid-range dagger.",
                cooldown: 4,
                giggleDmg: 10, giggleDuration: 3,
                spdDebuffPerTick: 0.12, defDebuffPerTick: 0.10,
            },
            lore: "The Answer. Pound for pound the toughest player ever. 6 feet, 165 lbs, and he went at everybody — fearless.",
        },
        hakeem: {
            id: "hakeem", name: "Hakeem Olajuwon", emoji: "🕌",
            jersey: "34", era_tag: "The Dream",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Hakeem_Olajuwon_2015.jpg/200px-Hakeem_Olajuwon_2015.jpg",
            hp: 92, stamina: 84,
            scoring: 86, shooting: 55, defense: 92, speed: 72, dunking: 84, iq: 90,
            domain: "bigman",
            special: {
                name: "Dream Shake",
                desc: "The most beautiful post move ever. Pump fake, spin, pump fake again, up-and-under reverse layup. The defender has no idea what just happened.",
                cooldown: 4, multiplier: 1.7, dizzyChance: 0.45,
            },
            lore: "The Dream. Two rings, two Finals MVPs, and footwork so smooth it looked like a dance. The greatest defensive center ever.",
        },
        duncan: {
            id: "duncan", name: "Tim Duncan", emoji: "🏦",
            jersey: "21", era_tag: "Big Fundamental",
            photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Tim_Duncan.jpg/200px-Tim_Duncan.jpg",
            hp: 94, stamina: 90,
            scoring: 84, shooting: 60, defense: 94, speed: 62, dunking: 80, iq: 96,
            domain: "bigman",
            special: {
                name: "Bank Shot",
                desc: "The most automatic shot in NBA history. Off the glass, perfect angle, nothing but net. Boring? Maybe. Unstoppable? Always.",
                cooldown: 3, multiplier: 1.5, critBonus: 0.25,
            },
            lore: "The Big Fundamental. Five rings across three decades. Quiet dominance. The greatest power forward of all time.",
        },
    };

    /* ────────────────────── ENVIRONMENTS ───────────────────── */

    const ENVIRONMENTS = {
        playoffs: {
            name: "Playoffs",
            emoji: "🏆",
            base: {
                allround: { scoring: 1.10, defense: 1.08 },
                shooter:  { scoring: 1.05 },
                bigman:   { defense: 1.10, scoring: 1.05 },
            },
            overrides: {
                jordan:  { scoring: 1.20, defense: 1.15 },
                kobe:    { scoring: 1.15, stamina: 1.10 },
                lebron:  { scoring: 1.12, hp: 1.08 },
                duncan:  { defense: 1.18, stamina: 1.10 },
                hakeem:  { defense: 1.15, scoring: 1.10 },
                bird:    { scoring: 1.12, defense: 1.08 },
                iverson: { speed: 1.10, scoring: 1.08 },
                curry:   { scoring: 0.92 },
            },
            rules: [
                "🏆 Clutch players thrive — Jordan, Kobe, LeBron, Duncan get big boosts",
                "🎯 Playoff pressure slightly nerfs inconsistent shooters",
                "🛡️ Defense intensifies — big men anchor the paint",
                "💪 Physical play rewarded — no easy buckets",
                "🧠 High-IQ players read defenses better under pressure",
            ],
        },
        streetball: {
            name: "Street Ball",
            emoji: "🏀",
            base: {
                allround: { speed: 1.08, scoring: 1.05 },
                shooter:  { scoring: 1.10, speed: 1.05 },
                bigman:   { speed: 0.90, defense: 0.85 },
            },
            overrides: {
                iverson: { speed: 1.18, scoring: 1.15 },
                curry:   { scoring: 1.15, speed: 1.10 },
                magic:   { scoring: 1.10, speed: 1.08 },
                shaq:    { speed: 0.82, defense: 0.80 },
                duncan:  { scoring: 0.90, speed: 0.85 },
                wilt:    { speed: 0.88 },
            },
            rules: [
                "⛓️ Iverson and Curry OWN the streets — big boosts to speed and scoring",
                "✨ Flashy playmakers like Magic thrive on the blacktop",
                "🦍 Big men struggle — no refs, no structure, all handles",
                "⚡ Speed and athleticism matter most here",
                "🏀 No fouls, no mercy — every bucket is earned",
            ],
        },
        three_on_three: {
            name: "3-on-3",
            emoji: "🔥",
            base: {
                allround: { speed: 1.06, stamina: 1.08 },
                shooter:  { scoring: 1.08, stamina: 1.05, speed: 1.05 },
                bigman:   { stamina: 0.88, speed: 0.92 },
            },
            overrides: {
                curry:   { scoring: 1.12, speed: 1.08 },
                durant:  { scoring: 1.10, speed: 1.05 },
                giannis: { speed: 1.10, stamina: 1.05 },
                lebron:  { stamina: 1.10, speed: 1.05 },
                shaq:    { stamina: 0.80, speed: 0.85 },
                wilt:    { stamina: 0.85 },
            },
            rules: [
                "🔥 Half-court intensity — speed and stamina are king",
                "🎯 Shooters eat — more space to operate",
                "🦌 Versatile wings like KD, Giannis, LeBron dominate",
                "🦍 Traditional bigs get gassed fast in the half-court grind",
                "⚡ Quick recovery between possessions favors athletic players",
            ],
        },
        prime_years: {
            name: "Prime Years",
            emoji: "⭐",
            base: {
                allround: { hp: 1.05, scoring: 1.05, speed: 1.05, stamina: 1.05 },
                shooter:  { scoring: 1.08, speed: 1.05 },
                bigman:   { hp: 1.08, scoring: 1.08, defense: 1.05, speed: 1.05 },
            },
            overrides: {
                jordan:  { scoring: 1.15, speed: 1.12, defense: 1.10 },
                lebron:  { hp: 1.12, scoring: 1.10, speed: 1.10 },
                shaq:    { hp: 1.15, scoring: 1.18, defense: 1.10 },
                wilt:    { hp: 1.12, scoring: 1.15, speed: 1.10 },
                kobe:    { scoring: 1.12, speed: 1.10, stamina: 1.08 },
                giannis: { speed: 1.10, scoring: 1.08, hp: 1.08 },
                iverson: { scoring: 1.12, speed: 1.10 },
                hakeem:  { defense: 1.12, scoring: 1.10, speed: 1.08 },
            },
            rules: [
                "⭐ Every player gets their peak-era boost",
                "🐐 Jordan's '91 season — unstoppable in every way",
                "🦍 Prime Shaq is the most dominant force in basketball history",
                "👑 2013 LeBron was a basketball machine — no weaknesses",
                "💯 Young Wilt was a different animal entirely",
                "🐍 '06 Kobe dropped 81 — that version shows up here",
            ],
        },
    };

    /* ────────────────────── HELPERS ────────────────────────── */

    function applyEnvironment(animalId, envId) {
        const animal = structuredClone(ANIMALS[animalId]);
        const env    = ENVIRONMENTS[envId];
        if (!env) return animal;

        const baseMods     = env.base[animal.domain] || {};
        const overrideMods = env.overrides?.[animalId] || {};
        const merged = { ...baseMods, ...overrideMods };

        for (const [stat, mult] of Object.entries(merged)) {
            if (typeof animal[stat] === "number") {
                animal[stat] = Math.round(animal[stat] * mult);
            }
        }

        animal.hp       = Math.max(animal.hp,       5);
        animal.scoring  = Math.max(animal.scoring,  5);
        animal.defense  = Math.max(animal.defense,  3);
        animal.speed    = Math.max(animal.speed,    5);
        animal.stamina  = Math.max(animal.stamina,  5);
        animal.dunking  = Math.max(animal.dunking,  1);
        animal.shooting = Math.max(animal.shooting, 1);
        animal.iq       = Math.max(animal.iq,       1);

        return animal;
    }

    function getModifierBreakdown(animalId, envId) {
        const base = ANIMALS[animalId];
        const mod  = applyEnvironment(animalId, envId);
        const stats = ["scoring", "shooting", "defense", "speed", "dunking", "iq"];
        const result = {};
        for (const s of stats) {
            const pct = Math.round(((mod[s] - base[s]) / base[s]) * 100);
            result[s] = { base: base[s], modified: mod[s], pct };
        }
        return result;
    }

    return {
        ANIMALS,
        ENVIRONMENTS,
        applyEnvironment,
        getModifierBreakdown,
        animalIds:      () => Object.keys(ANIMALS),
        environmentIds: () => Object.keys(ENVIRONMENTS),
    };
})();
