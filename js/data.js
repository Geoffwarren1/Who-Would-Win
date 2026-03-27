/**
 * data.js — NBA player definitions and environment modifier rules.
 *
 * NBA "WHO WOULD WIN" VERSION
 * ───────────────────────────
 * Stats map to basketball attributes:
 *   HP   (❤️)  — durability / ability to take punishment
 *   ATK  (🔥)  — scoring ability
 *   DEF  (🛡️)  — defensive IQ / lockdown ability
 *   SPD  (⚡)  — athleticism / quickness
 *   STA  (🔋)  — stamina / motor
 *   INT  (🧠)  — basketball IQ (story flavor + tiebreak)
 *
 * Each player has a signature special move.
 */

// eslint-disable-next-line no-unused-vars
const AB_DATA = (() => {
    "use strict";

    /* ──────────────────────── PLAYERS ──────────────────────── */

    const ANIMALS = {
        jordan: {
            id: "jordan",
            name: "Michael Jordan",
            emoji: "🐐",
            hp: 92, atk: 98, def: 85, spd: 94, sta: 90,
            domain: "allround",
            int: 96,
            special: {
                name: "Fadeaway",
                desc: "The most unstoppable shot in basketball history. Elevates, hangs in the air, and drains it over the defender's outstretched hand.",
                cooldown: 3,
                multiplier: 1.9,
                dizzyChance: 0.30,
            },
            lore: "His Airness. Six rings. Five MVPs. The greatest to ever do it — with a killer instinct nobody could match.",
        },
        lebron: {
            id: "lebron",
            name: "LeBron James",
            emoji: "👑",
            hp: 98, atk: 92, def: 80, spd: 88, sta: 96,
            domain: "allround",
            int: 95,
            special: {
                name: "The Freight Train",
                desc: "Puts his head down and bulldozes through the lane like a runaway train. Defenders bounce off. And-one.",
                cooldown: 3,
                multiplier: 1.7,
                wobblyChance: 0.45,
                wobblyDmg: 7,
                wobblyDuration: 2,
            },
            lore: "The King. A physical freak who can play all five positions, with the vision of a point guard and the body of a linebacker.",
        },
        curry: {
            id: "curry",
            name: "Stephen Curry",
            emoji: "🎯",
            hp: 72, atk: 96, def: 55, spd: 88, sta: 80,
            domain: "shooter",
            int: 90,
            special: {
                name: "Deep Range Bomb",
                desc: "Pulls up from the logo — 35 feet out — and drains it with the confidence of a layup. The crowd erupts.",
                cooldown: 4,
                multiplier: 2.2,
                critBonus: 0.20,
            },
            lore: "Changed the game forever. The greatest shooter who ever lived — ranges from half court and makes it look effortless.",
        },
        shaq: {
            id: "shaq",
            name: "Shaquille O'Neal",
            emoji: "🦍",
            hp: 100, atk: 90, def: 82, spd: 60, sta: 70,
            domain: "bigman",
            int: 68,
            special: {
                name: "Shaq Attack",
                desc: "Catches the entry pass, drops a thunderous step, and dunks so hard the backboard shakes. Pure dominance.",
                cooldown: 3,
                multiplier: 1.8,
                wobblyChance: 0.55,
                wobblyDmg: 8,
                wobblyDuration: 3,
            },
            lore: "The most dominant force ever. 7'1\", 325 lbs of raw power. They literally changed the rules because of him.",
        },
        kobe: {
            id: "kobe",
            name: "Kobe Bryant",
            emoji: "🐍",
            hp: 88, atk: 95, def: 82, spd: 90, sta: 88,
            domain: "allround",
            int: 92,
            special: {
                name: "Mamba Mentality",
                desc: "Locks in with cold-blooded focus. Triple jab-step into a turnaround baseline fadeaway. Nothing but net.",
                cooldown: 4,
                multiplier: 1.85,
                dizzyChance: 0.25,
            },
            lore: "The Black Mamba. Five rings, relentless work ethic, and a mid-range game that was pure art. Mamba forever.",
        },
        giannis: {
            id: "giannis",
            name: "Giannis Antetokounmpo",
            emoji: "🦌",
            hp: 95, atk: 88, def: 78, spd: 92, sta: 90,
            domain: "allround",
            int: 72,
            special: {
                name: "Euro Step Slam",
                desc: "Takes off from the free-throw line with impossibly long strides. Euro step past two defenders. Thunderous dunk.",
                cooldown: 3,
                multiplier: 1.75,
                wobblyChance: 0.40,
                wobblyDmg: 6,
                wobblyDuration: 2,
            },
            lore: "The Greek Freak. Seven-foot wingspan, point guard skills, and an unstoppable drive to the basket. 2021 Finals legend.",
        },
        wilt: {
            id: "wilt",
            name: "Wilt Chamberlain",
            emoji: "💯",
            hp: 100, atk: 94, def: 75, spd: 78, sta: 95,
            domain: "bigman",
            int: 70,
            special: {
                name: "100-Point Explosion",
                desc: "Channels the ghost of that legendary night in Hershey. Every shot goes in. An avalanche of buckets that can't be stopped.",
                cooldown: 5,
                multiplier: 2.4,
                critBonus: 0.10,
            },
            lore: "The Big Dipper. 100 points in a game. 50 PPG for a season. Numbers so absurd they sound made up — but they're real.",
        },
        magic: {
            id: "magic",
            name: "Magic Johnson",
            emoji: "✨",
            hp: 85, atk: 82, def: 65, spd: 80, sta: 78,
            domain: "allround",
            int: 98,
            special: {
                name: "Showtime No-Look",
                desc: "Leads the fast break, freezes the defense with a no-look pass to himself off the backboard. Finishes with a baby hook.",
                cooldown: 4,
                multiplier: 1.6,
                accuracyDebuff: 0.25,
                inkDuration: 2,
            },
            lore: "Showtime. A 6'9\" point guard who could do everything. Five rings, three MVPs, and the most entertaining player ever.",
        },
        bird: {
            id: "bird",
            name: "Larry Bird",
            emoji: "🐦",
            hp: 86, atk: 90, def: 72, spd: 68, sta: 82,
            domain: "shooter",
            int: 97,
            special: {
                name: "Trash Talk Triple",
                desc: "Tells the defender exactly where he's shooting from. Then drains it in their face. Looks at the bench and shrugs.",
                cooldown: 4,
                multiplier: 1.8,
                accuracyDebuff: 0.20,
                inkDuration: 2,
            },
            lore: "Larry Legend. The ultimate competitor — talked trash, then backed it up every single time. Celtic pride personified.",
        },
        durant: {
            id: "durant",
            name: "Kevin Durant",
            emoji: "🔫",
            hp: 82, atk: 95, def: 68, spd: 86, sta: 80,
            domain: "shooter",
            int: 85,
            special: {
                name: "7-Foot Pullup",
                desc: "Rises up to his full 7-foot frame and releases a silky-smooth mid-range jumper over the defender. Unblockable at that height.",
                cooldown: 3,
                multiplier: 1.85,
                critBonus: 0.15,
            },
            lore: "The Slim Reaper. A 7-footer who handles like a guard and shoots like a sniper. The most unguardable scorer ever.",
        },
        iverson: {
            id: "iverson",
            name: "Allen Iverson",
            emoji: "⛓️",
            hp: 65, atk: 88, def: 50, spd: 97, sta: 72,
            domain: "allround",
            int: 75,
            special: {
                name: "Killer Crossover",
                desc: "The crossover that broke ankles and ended careers. Sends the defender stumbling, then pulls up for the mid-range dagger.",
                cooldown: 4,
                giggleDmg: 10,
                giggleDuration: 3,
                spdDebuffPerTick: 0.12,
                defDebuffPerTick: 0.10,
            },
            lore: "The Answer. Pound for pound the toughest player ever. 6 feet, 165 lbs, and he went at everybody — fearless.",
        },
        hakeem: {
            id: "hakeem",
            name: "Hakeem Olajuwon",
            emoji: "🕌",
            hp: 92, atk: 86, def: 90, spd: 72, sta: 84,
            domain: "bigman",
            int: 88,
            special: {
                name: "Dream Shake",
                desc: "The most beautiful post move ever. Pump fake, spin, pump fake again, up-and-under reverse layup. The defender has no idea what just happened.",
                cooldown: 4,
                multiplier: 1.7,
                dizzyChance: 0.45,
            },
            lore: "The Dream. Two rings, two Finals MVPs, and footwork so smooth it looked like a dance. The greatest defensive center ever.",
        },
        duncan: {
            id: "duncan",
            name: "Tim Duncan",
            emoji: "🏦",
            hp: 94, atk: 82, def: 92, spd: 62, sta: 90,
            domain: "bigman",
            int: 94,
            special: {
                name: "Bank Shot",
                desc: "The most automatic shot in NBA history. Off the glass, perfect angle, nothing but net. Boring? Maybe. Unstoppable? Always.",
                cooldown: 3,
                multiplier: 1.5,
                critBonus: 0.25,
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
                allround: { atk: 1.10, def: 1.08 },
                shooter:  { atk: 1.05 },
                bigman:   { def: 1.10, atk: 1.05 },
            },
            overrides: {
                jordan: { atk: 1.20, def: 1.15 },
                kobe:   { atk: 1.15, sta: 1.10 },
                lebron: { atk: 1.12, hp: 1.08 },
                duncan: { def: 1.18, sta: 1.10 },
                hakeem: { def: 1.15, atk: 1.10 },
                bird:   { atk: 1.12, def: 1.08 },
                iverson:{ spd: 1.10, atk: 1.08 },
                curry:  { atk: 0.92 },
            },
            rules: [
                "🏆 Clutch players thrive — Jordan, Kobe, LeBron, Duncan get big boosts",
                "🎯 Playoff pressure slightly nerfs inconsistent shooters",
                "🛡️ Defense intensifies — big men anchor the paint",
                "💪 Physical play rewarded — no easy buckets",
                "🧠 High-IQ players (INT > 90) read defenses better",
            ],
        },
        streetball: {
            name: "Street Ball",
            emoji: "🏀",
            base: {
                allround: { spd: 1.08, atk: 1.05 },
                shooter:  { atk: 1.10, spd: 1.05 },
                bigman:   { spd: 0.90, def: 0.85 },
            },
            overrides: {
                iverson: { spd: 1.18, atk: 1.15 },
                curry:   { atk: 1.15, spd: 1.10 },
                magic:   { atk: 1.10, spd: 1.08 },
                shaq:    { spd: 0.82, def: 0.80 },
                duncan:  { atk: 0.90, spd: 0.85 },
                wilt:    { spd: 0.88 },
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
                allround: { spd: 1.06, sta: 1.08 },
                shooter:  { atk: 1.08, sta: 1.05, spd: 1.05 },
                bigman:   { sta: 0.88, spd: 0.92 },
            },
            overrides: {
                curry:   { atk: 1.12, spd: 1.08 },
                durant:  { atk: 1.10, spd: 1.05 },
                giannis: { spd: 1.10, sta: 1.05 },
                lebron:  { sta: 1.10, spd: 1.05 },
                shaq:    { sta: 0.80, spd: 0.85 },
                wilt:    { sta: 0.85 },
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
                allround: { hp: 1.05, atk: 1.05, spd: 1.05, sta: 1.05 },
                shooter:  { atk: 1.08, spd: 1.05 },
                bigman:   { hp: 1.08, atk: 1.08, def: 1.05, spd: 1.05 },
            },
            overrides: {
                jordan: { atk: 1.15, spd: 1.12, def: 1.10 },
                lebron: { hp: 1.12, atk: 1.10, spd: 1.10 },
                shaq:   { hp: 1.15, atk: 1.18, def: 1.10 },
                wilt:   { hp: 1.12, atk: 1.15, spd: 1.10 },
                kobe:   { atk: 1.12, spd: 1.10, sta: 1.08 },
                giannis:{ spd: 1.10, atk: 1.08, hp: 1.08 },
                iverson:{ atk: 1.12, spd: 1.10 },
                hakeem: { def: 1.12, atk: 1.10, spd: 1.08 },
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

        animal.hp  = Math.max(animal.hp,  5);
        animal.atk = Math.max(animal.atk, 5);
        animal.def = Math.max(animal.def, 3);
        animal.spd = Math.max(animal.spd, 5);
        animal.sta = Math.max(animal.sta, 5);

        return animal;
    }

    function getModifierBreakdown(animalId, envId) {
        const base = ANIMALS[animalId];
        const mod  = applyEnvironment(animalId, envId);
        const stats = ["hp", "atk", "def", "spd", "sta"];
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
