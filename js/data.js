/**
 * data.js — Animal definitions and environment modifier rules.
 *
 * KID-FRIENDLY VERSION
 * ────────────────────
 * Stats are renamed for young readers:
 *   Hearts  (❤️)  — how long they can keep playing
 *   Power   (💪)  — how strong their moves are
 *   Tough   (🛡️)  — how well they handle getting bumped
 *   Speed   (⚡)  — how fast they zoom around
 *   Energy  (🔋)  — how long before they get tired
 *   Smarts  (🧠)  — how clever they are (story flavor + tiebreak)
 *
 * All abilities are playful and non-violent:
 *   "Bear Hug", "Silly Slither", "Big Splash", etc.
 */

// eslint-disable-next-line no-unused-vars
const AB_DATA = (() => {
    "use strict";

    /* ──────────────────────── ANIMALS ──────────────────────── */

    const ANIMALS = {
        lion: {
            id:   "lion",
            name: "Lion",
            emoji: "🦁",
            hp: 85, atk: 80, def: 68, spd: 76, sta: 70,
            domain: "land",
            int: 62,
            special: {
                name: "Big Jump!",
                desc: "Leaps super high and lands with a big THUMP! Might make the other animal dizzy!",
                cooldown: 3,
                multiplier: 1.6,
                dizzyChance: 0.35,
            },
            lore: "The king of the playground! Really strong and loud, with a super cool mane.",
        },
        tiger: {
            id:   "tiger",
            name: "Bengal Tiger",
            emoji: "🐯",
            hp: 88, atk: 86, def: 70, spd: 80, sta: 72,
            domain: "land",
            int: 70,
            special: {
                name: "Surprise Pounce!",
                desc: "Sneaks up really quietly, then — SURPRISE! A big pounce! Extra sneaky on the first turn.",
                cooldown: 4,
                multiplier: 1.9,
                critBonus: 0.15,
            },
            lore: "The biggest cat in the world! Super sneaky and really really strong.",
        },
        orca: {
            id:   "orca",
            name: "Orca",
            emoji: "🐋",
            hp: 100, atk: 92, def: 78, spd: 86, sta: 82,
            domain: "ocean",
            int: 90,
            special: {
                name: "Big Splash!",
                desc: "Zooms through the water and makes a HUGE splash! Might knock the other animal over! In the ocean, gets them all soaking wet too!",
                cooldown: 4,
                multiplier: 2.0,
                knockoverChance: 0.40,
                soakDmgPerTurn: 8,
                soakDuration: 2,
            },
            lore: "Super smart ocean buddy! The fastest swimmer and really good at teamwork.",
        },
        octopus: {
            id:   "octopus",
            name: "Octopus",
            emoji: "🐙",
            hp: 52, atk: 55, def: 40, spd: 70, sta: 62,
            domain: "ocean",
            int: 97,
            special: {
                name: "Ink Squirt + Tickle Hug!",
                desc: "Squirts ink so nobody can see, then wraps all eight arms around for a big tickle hug! Hard to move when you're laughing!",
                cooldown: 4,
                accuracyDebuff: 0.30,
                inkDuration: 2,
                hugDmg: 10,
                hugDuration: 2,
                spdDebuff: 0.20,
            },
            lore: "The smartest animal with no bones! Has eight wiggly arms and can squirt ink!",
        },
        bear: {
            id:   "bear",
            name: "Grizzly Bear",
            emoji: "🐻",
            hp: 98, atk: 84, def: 80, spd: 56, sta: 86,
            domain: "land",
            int: 55,
            special: {
                name: "Bear Hug!",
                desc: "Wraps those big fluffy arms around for a HUGE bear hug! So tight it might make the other animal all wobbly!",
                cooldown: 3,
                multiplier: 1.5,
                wobblyChance: 0.50,
                wobblyDmg: 6,
                wobblyDuration: 3,
            },
            lore: "Big, fluffy, and super strong! Loves honey and can keep going forever.",
        },
        mamba: {
            id:   "mamba",
            name: "Black Mamba",
            emoji: "🐍",
            hp: 42, atk: 70, def: 25, spd: 97, sta: 55,
            domain: "land",
            int: 50,
            special: {
                name: "Silly Slither!",
                desc: "Zoops around super fast and does a tickle boop! Makes the other animal get the giggles so bad they slow down and get wobbly!",
                cooldown: 5,
                giggleDmg: 9,
                giggleDuration: 4,
                spdDebuffPerTick: 0.10,
                defDebuffPerTick: 0.08,
            },
            lore: "The fastest snake ever! Super zippy and wiggly. Small but tricky!",
        },
    };

    /* ────────────────────── ENVIRONMENTS ───────────────────── */

    const ENVIRONMENTS = {
        ocean: {
            name: "Ocean",
            emoji: "🌊",
            base: {
                ocean: { hp: 1.15, atk: 1.20, def: 1.10, spd: 1.15, sta: 1.10 },
                land:  { hp: 0.65, atk: 0.55, def: 0.60, spd: 0.45, sta: 0.50 },
            },
            overrides: {
                lion:  { sta: 0.40 },
                tiger: { spd: 0.55, atk: 0.65 },
                bear:  { spd: 0.50, sta: 0.55 },
            },
            rules: [
                "🐠 Ocean animals get way stronger here! Everything goes up!",
                "🏊 Land animals have a hard time swimming — most of their stats go down a lot.",
                "🐯 Tiger and Bear can swim a little, so they're not AS weak.",
                "🐋 Orca's Big Splash soaks everyone!",
                "🐍 Black Mamba really doesn't like water!",
            ],
        },
        desert: {
            name: "Desert",
            emoji: "🏜️",
            base: {
                ocean: { hp: 0.45, atk: 0.40, def: 0.45, spd: 0.35, sta: 0.30 },
                land:  { sta: 0.88 },
            },
            overrides: {
                mamba: { atk: 1.15, spd: 1.12 },
                lion:  { sta: 0.82 },
                bear:  { sta: 0.78, spd: 0.90 },
            },
            rules: [
                "🌊 Ocean animals are super tired here — way too hot and dry!",
                "☀️ Land animals lose a little energy from the heat.",
                "🐍 Black Mamba LOVES the desert! Gets faster and stronger!",
                "🐻 Grizzly Bear gets extra tired — too much fur for the heat!",
                "🔥 The heat makes tickle boops extra effective!",
            ],
        },
        rainforest: {
            name: "Rainforest",
            emoji: "🌴",
            base: {
                ocean: { hp: 0.75, atk: 0.70, def: 0.75, spd: 0.65, sta: 0.70 },
                land:  { spd: 1.08, atk: 1.05 },
            },
            overrides: {
                tiger: { atk: 1.18, spd: 1.12 },
                mamba: { spd: 1.10, atk: 1.10 },
                octopus: { sta: 0.60 },
            },
            rules: [
                "🌳 Land animals get a little boost — lots of places to hide!",
                "🌊 Ocean animals are weaker but not as bad as the desert.",
                "🐯 Bengal Tiger is the BEST here — super sneaky in the jungle!",
                "🐍 Black Mamba loves hiding in the trees!",
                "🧠 Really smart animals (Smarts > 80) aim better here!",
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
