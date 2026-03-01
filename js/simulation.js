/**
 * simulation.js — Deterministic, seeded battle simulation (kid-friendly version).
 *
 * All combat language is playful:
 *   - "bonk", "bump", "boop", "splash", "tickle", "hug"
 *   - Status effects: dizzy, wobbly, giggly, soaked, can't-see, hugged
 *   - Final blow: gentle (pushed over, too tired, ran away giggling)
 */

// eslint-disable-next-line no-unused-vars
const AB_SIM = (() => {
    "use strict";

    const MAX_ROUNDS = 20;

    /* ───────────── Mulberry32 seeded PRNG ──────────────────── */

    function hashString(str) {
        let h = 0;
        for (let i = 0; i < str.length; i++) {
            h = ((h << 5) - h) + str.charCodeAt(i);
            h |= 0;
        }
        return h >>> 0;
    }

    function mulberry32(seed) {
        let s = seed | 0;
        return function next() {
            s = (s + 0x6D2B79F5) | 0;
            let t = Math.imul(s ^ (s >>> 15), 1 | s);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function makeSeed(idA, idB, envId) {
        return hashString(`${idA}|${idB}|${envId}`);
    }

    /* ───────────── Status effect helpers ───────────────────── */

    function tickStatusEffects(fighter, log, rng) {
        let totalDot = 0;

        // Giggles (from mamba's Silly Slither)
        if (fighter.statuses.giggles > 0) {
            const dmg = fighter.giggleDmg || 9;
            totalDot += dmg;
            fighter.spd = Math.max(5, Math.round(fighter.spd * (1 - (fighter.giggleSpdDebuff || 0.10))));
            fighter.def = Math.max(3, Math.round(fighter.def * (1 - (fighter.giggleDefDebuff || 0.08))));
            fighter.statuses.giggles--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Giggles", dmg,
                text: `🤣 ${fighter.name} can't stop giggling! Lost ${dmg} hearts and got slower!`,
            });
        }

        // Wobbly (from bear's Bear Hug)
        if (fighter.statuses.wobbly > 0) {
            const dmg = fighter.wobblyDmg || 6;
            totalDot += dmg;
            fighter.statuses.wobbly--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Wobbly", dmg,
                text: `😵‍💫 ${fighter.name} is still wobbly from that bear hug! Lost ${dmg} hearts!`,
            });
        }

        // Soaked (from orca's Big Splash in ocean)
        if (fighter.statuses.soaked > 0) {
            const dmg = fighter.soakDmg || 8;
            totalDot += dmg;
            fighter.statuses.soaked--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Soaked", dmg,
                text: `💦 ${fighter.name} is soaking wet and shivering! Lost ${dmg} hearts!`,
            });
        }

        // Hugged (from octopus's Tickle Hug)
        if (fighter.statuses.hugged > 0) {
            const dmg = fighter.hugDmg || 10;
            totalDot += dmg;
            fighter.statuses.hugged--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Hugged", dmg,
                text: `🐙 ${fighter.name} is all wrapped up in tentacles! Lost ${dmg} hearts!`,
            });
        }

        fighter.hp -= totalDot;
        return totalDot;
    }

    /* ───────────── Damage calculation ──────────────────────── */

    function calcDamage(attacker, defender, rng, specialMult = 1.0) {
        const roll = 0.8 + rng() * 0.4;
        let raw = attacker.atk * 0.30 * roll * specialMult;
        raw *= (100 / (100 + defender.def));

        if (attacker.sta < 20) raw *= 0.5;

        // Ink-cloud: can't see!
        if (attacker.statuses.cantSee > 0) {
            if (rng() < (attacker.inkAccDebuff || 0.30)) {
                return { dmg: 0, missed: true };
            }
        }

        return { dmg: Math.max(1, Math.round(raw)), missed: false };
    }

    /* ───────────── Single-fighter turn ─────────────────────── */

    function executeTurn(attacker, defender, round, envId, rng, log) {
        // Dizzy?
        if (attacker.statuses.dizzy > 0) {
            attacker.statuses.dizzy--;
            log.push({
                type: "stun", actor: attacker.name,
                text: `😵 ${attacker.name} is too dizzy to do anything! Stars are spinning around their head!`,
            });
            return;
        }

        const canSpecial = attacker.specialCooldown <= 0;
        const useSpecial = canSpecial && (round === 1 || rng() < 0.5);

        if (useSpecial) {
            attacker.specialCooldown = attacker.specialData.cooldown;
            executeSpecial(attacker, defender, round, envId, rng, log);
        } else {
            executeBasicAttack(attacker, defender, rng, log);
        }
    }

    function executeBasicAttack(attacker, defender, rng, log) {
        const { dmg, missed } = calcDamage(attacker, defender, rng);
        if (missed) {
            log.push({
                type: "miss", actor: attacker.name, target: defender.name,
                text: `🫣 ${attacker.name} tries to bonk ${defender.name} but can't see through the ink! Whoops!`,
            });
            return;
        }

        let critChance = 0.10;
        if (attacker.id === "tiger") critChance += (attacker.specialData.critBonus || 0);
        const isCrit = rng() < critChance;
        const finalDmg = isCrit ? Math.round(dmg * 1.5) : dmg;

        defender.hp -= finalDmg;

        const bonkWords = ["bonks", "bumps", "boops", "pushes", "nudges", "pokes"];
        const word = bonkWords[Math.floor(rng() * bonkWords.length)];

        log.push({
            type: isCrit ? "crit" : "attack",
            actor: attacker.name, target: defender.name,
            dmg: finalDmg,
            text: isCrit
                ? `⭐ WOW! ${attacker.name} does a SUPER ${word.toUpperCase()} on ${defender.name}! ${finalDmg} hearts gone!`
                : `${attacker.emoji || "🐾"} ${attacker.name} ${word} ${defender.name}! ${finalDmg} hearts gone!`,
        });
    }

    function executeSpecial(attacker, defender, round, envId, rng, log) {
        const spec = attacker.specialData;

        switch (attacker.id) {
            case "lion": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🦁 ${attacker.name} tries a Big Jump but can't see where to land! Oopsie!` });
                    return;
                }
                defender.hp -= dmg;
                const dizzy = rng() < spec.dizzyChance;
                if (dizzy) defender.statuses.dizzy = 1;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🦁 ${attacker.name} does a BIG JUMP! THUMP! ${dmg} hearts!`
                        + (dizzy ? ` ${defender.name} is dizzy! 😵` : ""),
                });
                break;
            }
            case "tiger": {
                const mult = round === 1 ? spec.multiplier : spec.multiplier * 0.7;
                const { dmg, missed } = calcDamage(attacker, defender, rng, mult);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🐯 ${attacker.name} tries to sneak up but trips! Silly tiger!` });
                    return;
                }
                defender.hp -= dmg;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: round === 1
                        ? `🐯 SURPRISE! ${attacker.name} sneaks up and goes POUNCE! ${dmg} hearts! What a sneak!`
                        : `🐯 ${attacker.name} jumps out and goes POUNCE! ${dmg} hearts!`,
                });
                break;
            }
            case "orca": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🐋 ${attacker.name} makes a big splash but misses! Water everywhere!` });
                    return;
                }
                defender.hp -= dmg;
                const knockedOver = rng() < spec.knockoverChance;
                if (knockedOver) defender.statuses.dizzy = 1;
                if (envId === "ocean") {
                    defender.statuses.soaked = spec.soakDuration;
                    defender.soakDmg = spec.soakDmgPerTurn;
                }
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🐋 ${attacker.name} makes a HUUUGE SPLASH! 🌊 ${dmg} hearts!`
                        + (knockedOver ? ` ${defender.name} got knocked over! 😵` : "")
                        + (envId === "ocean" ? ` ${defender.name} is soaking wet! 💦` : ""),
                });
                break;
            }
            case "octopus": {
                defender.statuses.cantSee = spec.inkDuration;
                defender.inkAccDebuff = spec.accuracyDebuff;
                defender.statuses.hugged = spec.hugDuration;
                defender.hugDmg = spec.hugDmg;
                defender.spd = Math.max(5, Math.round(defender.spd * (1 - spec.spdDebuff)));
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg: 0,
                    text: `🐙 ${attacker.name} squirts INK everywhere! PSSSHH! Then wraps all eight arms around ${defender.name} for a tickle hug! 🎉 Can't see! Can't move! Hahaha!`,
                });
                break;
            }
            case "bear": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🐻 ${attacker.name} opens arms for a bear hug but ${defender.name} dodges! So close!` });
                    return;
                }
                defender.hp -= dmg;
                const wobbly = rng() < spec.wobblyChance;
                if (wobbly) {
                    defender.statuses.wobbly = spec.wobblyDuration;
                    defender.wobblyDmg = spec.wobblyDmg;
                }
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🐻 ${attacker.name} gives a BIIIG BEAR HUG! SQUEEEZE! ${dmg} hearts!`
                        + (wobbly ? ` ${defender.name} is all wobbly now! 😵‍💫` : ""),
                });
                break;
            }
            case "mamba": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, 0.8);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🐍 ${attacker.name} tries a tickle boop but misses! Hehe!` });
                    return;
                }
                defender.hp -= dmg;
                defender.statuses.giggles = spec.giggleDuration;
                defender.giggleDmg = spec.giggleDmg;
                defender.giggleSpdDebuff = spec.spdDebuffPerTick;
                defender.giggleDefDebuff = spec.defDebuffPerTick;
                if (envId === "desert") {
                    defender.giggleDmg += 3;
                }
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🐍 ${attacker.name} does a SILLY SLITHER and tickle boops ${defender.name}! ${dmg} hearts! Now ${defender.name} has the GIGGLES! 🤣`
                        + (envId === "desert" ? " The hot sun makes the giggles even worse!" : ""),
                });
                break;
            }
        }
    }

    /* ───────────── Main simulation entry-point ────────────── */

    function simulate(idA, idB, envId) {
        const seed = makeSeed(idA, idB, envId);
        const rng  = mulberry32(seed);

        const a = AB_DATA.applyEnvironment(idA, envId);
        const b = AB_DATA.applyEnvironment(idB, envId);

        // Attach emoji from ANIMALS data
        a.emoji = AB_DATA.ANIMALS[idA].emoji;
        b.emoji = AB_DATA.ANIMALS[idB].emoji;

        [a, b].forEach(f => {
            f.maxHp = f.hp;
            f.specialData = AB_DATA.ANIMALS[f.id].special;
            f.specialCooldown = 0;
            f.statuses = { giggles: 0, wobbly: 0, soaked: 0, hugged: 0, cantSee: 0, dizzy: 0 };
        });

        const fullLog = [];
        let lastAction = null;

        for (let round = 1; round <= MAX_ROUNDS; round++) {
            const roundLog = [];
            roundLog.push({
                type: "round", round,
                text: `🔔 Round ${round}! Ding ding!`,
            });

            const first  = a.spd >= b.spd ? a : b;
            const second = first === a ? b : a;

            tickStatusEffects(first, roundLog, rng);
            if (first.hp <= 0) {
                lastAction = roundLog[roundLog.length - 1];
                fullLog.push(...roundLog);
                break;
            }
            tickStatusEffects(second, roundLog, rng);
            if (second.hp <= 0) {
                lastAction = roundLog[roundLog.length - 1];
                fullLog.push(...roundLog);
                break;
            }

            executeTurn(first, second, round, envId, rng, roundLog);
            if (second.hp <= 0) {
                lastAction = roundLog[roundLog.length - 1];
                fullLog.push(...roundLog);
                break;
            }

            executeTurn(second, first, round, envId, rng, roundLog);
            if (first.hp <= 0) {
                lastAction = roundLog[roundLog.length - 1];
                fullLog.push(...roundLog);
                break;
            }

            const drainA = 5 + Math.round(rng() * 3);
            const drainB = 5 + Math.round(rng() * 3);
            a.sta = Math.max(0, a.sta - drainA);
            b.sta = Math.max(0, b.sta - drainB);

            if (a.specialCooldown > 0) a.specialCooldown--;
            if (b.specialCooldown > 0) b.specialCooldown--;
            if (a.statuses.cantSee > 0) a.statuses.cantSee--;
            if (b.statuses.cantSee > 0) b.statuses.cantSee--;

            fullLog.push(...roundLog);
        }

        let winner, loser;
        if (a.hp <= 0 && b.hp <= 0) {
            winner = resolveWinner(a, b, rng);
            loser  = winner === a ? b : a;
        } else if (a.hp <= 0) {
            winner = b; loser = a;
        } else if (b.hp <= 0) {
            winner = a; loser = b;
        } else {
            winner = resolveWinner(a, b, rng);
            loser  = winner === a ? b : a;
            fullLog.push({
                type: "timeout",
                text: `⏰ Time's up! ${winner.name} has more energy left and wins!`,
            });
        }

        const finalBlow = buildFinalBlow(winner, loser, lastAction, envId);
        fullLog.push(finalBlow);

        return {
            winner: { ...winner },
            loser:  { ...loser },
            winnerOriginal: AB_DATA.applyEnvironment(winner.id, envId),
            loserOriginal:  AB_DATA.applyEnvironment(loser.id, envId),
            environment: envId,
            log: fullLog,
            finalBlow,
            seed,
        };
    }

    function resolveWinner(a, b, rng) {
        if (a.hp !== b.hp) return a.hp > b.hp ? a : b;
        if (a.spd !== b.spd) return a.spd > b.spd ? a : b;
        if (a.int !== b.int) return a.int > b.int ? a : b;
        return rng() < 0.5 ? a : b;
    }

    function buildFinalBlow(winner, loser, lastAction, envId) {
        const FINAL_MOVES = {
            lion:    { verb: "does one last BIG JUMP right on top of", noun: "a super duper mega jump" },
            tiger:   { verb: "sneaks up one last time and gives a gentle push to", noun: "the sneakiest pounce ever" },
            orca:    { verb: "makes the BIGGEST splash ever and knocks over", noun: "a mega super splash" },
            octopus: { verb: "wraps all eight arms around and tickles", noun: "the ultimate tickle hug" },
            bear:    { verb: "gives the biggest, squishiest bear hug to", noun: "the world's biggest bear hug" },
            mamba:   { verb: "does the fastest silly slither ever around", noun: "a super speedy tickle boop" },
        };

        const move = FINAL_MOVES[winner.id] || { verb: "outplays", noun: "an amazing move" };

        return {
            type: "final",
            winner: winner.name,
            winnerId: winner.id,
            winnerEmoji: winner.emoji || "🏆",
            loser: loser.name,
            loserId: loser.id,
            loserEmoji: loser.emoji || "😴",
            environment: envId,
            verb: move.verb,
            noun: move.noun,
            text: `🎉 THE BIG FINISH! ${winner.name} ${move.verb} ${loser.name} with ${move.noun}! ${loser.name} falls over and says "Good game!" 🤝`,
        };
    }

    return { simulate, makeSeed };
})();
