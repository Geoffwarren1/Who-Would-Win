/**
 * simulation.js — Deterministic, seeded battle simulation (NBA version).
 *
 * Basketball language:
 *   - "scored on", "crossed up", "posterized", "locked down"
 *   - Status effects: ankles broken, demoralized, gassed, shook, locked up
 *   - Final blow: signature finishing move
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

        // Ankles broken (from Iverson's Killer Crossover)
        if (fighter.statuses.giggles > 0) {
            const dmg = fighter.giggleDmg || 10;
            totalDot += dmg;
            fighter.speed   = Math.max(5, Math.round(fighter.speed   * (1 - (fighter.giggleSpdDebuff || 0.12))));
            fighter.defense = Math.max(3, Math.round(fighter.defense * (1 - (fighter.giggleDefDebuff || 0.10))));
            fighter.statuses.giggles--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Ankles Broken", dmg,
                text: `🩼 ${fighter.name} is still recovering from that crossover! Lost ${dmg} HP and can't stay in front!`,
            });
        }

        // Demoralized (from Shaq/LeBron/Giannis power moves)
        if (fighter.statuses.wobbly > 0) {
            const dmg = fighter.wobblyDmg || 7;
            totalDot += dmg;
            fighter.statuses.wobbly--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Demoralized", dmg,
                text: `😤 ${fighter.name} is still shook from that poster! Lost ${dmg} HP!`,
            });
        }

        // Gassed (from stamina drain in 3-on-3)
        if (fighter.statuses.soaked > 0) {
            const dmg = fighter.soakDmg || 8;
            totalDot += dmg;
            fighter.statuses.soaked--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Gassed", dmg,
                text: `😮‍💨 ${fighter.name} is gassed! Hands on knees. Lost ${dmg} HP!`,
            });
        }

        // Locked Up (from Magic/Bird's disruption)
        if (fighter.statuses.hugged > 0) {
            const dmg = fighter.hugDmg || 10;
            totalDot += dmg;
            fighter.statuses.hugged--;
            log.push({
                type: "status", target: fighter.name,
                effect: "Locked Up", dmg,
                text: `🔒 ${fighter.name} can't get open! Completely locked up! Lost ${dmg} HP!`,
            });
        }

        fighter.hp -= totalDot;
        return totalDot;
    }

    /* ───────────── Damage calculation ──────────────────────── */

    function calcDamage(attacker, defender, rng, specialMult = 1.0) {
        const roll = 0.8 + rng() * 0.4;
        let raw = attacker.scoring * 0.30 * roll * specialMult;
        raw *= (100 / (100 + defender.defense));

        if (attacker.stamina < 20) raw *= 0.5;

        // Shook: can't shoot straight
        if (attacker.statuses.cantSee > 0) {
            if (rng() < (attacker.inkAccDebuff || 0.25)) {
                return { dmg: 0, missed: true };
            }
        }

        return { dmg: Math.max(1, Math.round(raw)), missed: false };
    }

    /* ───────────── Single-fighter turn ─────────────────────── */

    function executeTurn(attacker, defender, round, envId, rng, log) {
        if (attacker.statuses.dizzy > 0) {
            attacker.statuses.dizzy--;
            log.push({
                type: "stun", actor: attacker.name,
                text: `😵 ${attacker.name} is still picking themselves up off the floor! Lost their balance completely!`,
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
                text: `🧱 ${attacker.name} puts up a shot but it clanks off the rim! Completely rattled!`,
            });
            return;
        }

        // Base crit + shooting stat bonus for elite shooters (2K shooting rating matters)
        let critChance = 0.10;
        if (["curry", "durant", "bird"].includes(attacker.id)) {
            critChance += (attacker.specialData.critBonus || 0);
        }
        if (attacker.shooting >= 85) {
            critChance += (attacker.shooting - 85) / 200;
        }
        const isCrit = rng() < critChance;
        const finalDmg = isCrit ? Math.round(dmg * 1.5) : dmg;

        defender.hp -= finalDmg;

        const moveWords = ["scores on", "gets a bucket over", "drains one on", "hits the step-back over", "drives past", "pulls up on"];
        const word = moveWords[Math.floor(rng() * moveWords.length)];

        log.push({
            type: isCrit ? "crit" : "attack",
            actor: attacker.name, target: defender.name,
            dmg: finalDmg,
            text: isCrit
                ? `🔥 AND-ONE! ${attacker.name} ${word} ${defender.name} with AUTHORITY! ${finalDmg} damage!`
                : `${attacker.emoji || "🏀"} ${attacker.name} ${word} ${defender.name}! ${finalDmg} damage!`,
        });
    }

    function executeSpecial(attacker, defender, round, envId, rng, log) {
        const spec = attacker.specialData;

        switch (attacker.id) {
            /* ── Jordan: Fadeaway ── */
            case "jordan": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🐐 ${attacker.name} rises for the fadeaway... rare miss! Rim rejects it!` });
                    return;
                }
                defender.hp -= dmg;
                const dizzy = rng() < spec.dizzyChance;
                if (dizzy) defender.statuses.dizzy = 1;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🐐 ${attacker.name} rises... FADEAWAY! Nothing but net! ${dmg} damage!`
                        + (dizzy ? ` ${defender.name} is completely shook! 😵` : ""),
                });
                break;
            }
            /* ── LeBron: Freight Train ── */
            case "lebron": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `👑 ${attacker.name} puts his head down and drives... blocked at the rim!` });
                    return;
                }
                defender.hp -= dmg;
                const wobLbj = rng() < spec.wobblyChance;
                if (wobLbj) { defender.statuses.wobbly = spec.wobblyDuration; defender.wobblyDmg = spec.wobblyDmg; }
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `👑 THE FREIGHT TRAIN! ${attacker.name} barrels through the lane! POSTERIZED! ${dmg} damage!`
                        + (wobLbj ? ` ${defender.name} is demoralized after that poster! 😤` : ""),
                });
                break;
            }
            /* ── Curry: Deep Range Bomb ── */
            case "curry": {
                const mult = round === 1 ? spec.multiplier : spec.multiplier * 0.85;
                const { dmg, missed } = calcDamage(attacker, defender, rng, mult);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🎯 ${attacker.name} pulls up from DEEP... in and out! So close!` });
                    return;
                }
                defender.hp -= dmg;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: round === 1
                        ? `🎯 BANG! BANG! ${attacker.name} from WAY DOWNTOWN! ${dmg} damage! The crowd goes INSANE!`
                        : `🎯 ${attacker.name} pulls up from the logo — SPLASH! ${dmg} damage!`,
                });
                break;
            }
            /* ── Shaq: Shaq Attack ── */
            case "shaq": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🦍 ${attacker.name} goes up for the slam but gets stripped! Rare!` });
                    return;
                }
                defender.hp -= dmg;
                const dunkBoost = attacker.dunking > 90 ? 0.10 : 0;
                const wobShaq = rng() < (spec.wobblyChance + dunkBoost);
                if (wobShaq) { defender.statuses.wobbly = spec.wobblyDuration; defender.wobblyDmg = spec.wobblyDmg; }
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🦍 SHAQ ATTACK! ${attacker.name} catches it in the post and SLAMS IT HOME! The rim is shaking! ${dmg} damage!`
                        + (wobShaq ? ` ${defender.name} just got put on a poster! 😤` : ""),
                });
                break;
            }
            /* ── Kobe: Mamba Mentality ── */
            case "kobe": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🐍 ${attacker.name} pulls up for the turnaround... rattles out! Mamba shakes it off.` });
                    return;
                }
                defender.hp -= dmg;
                const dizzyKobe = rng() < spec.dizzyChance;
                if (dizzyKobe) defender.statuses.dizzy = 1;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🐍 MAMBA MENTALITY! ${attacker.name} with the triple jab-step, turnaround fadeaway — MONEY! ${dmg} damage!`
                        + (dizzyKobe ? ` ${defender.name} can't believe that just went in! 😵` : ""),
                });
                break;
            }
            /* ── Giannis: Euro Step Slam ── */
            case "giannis": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🦌 ${attacker.name} takes off from the free-throw line but gets blocked! What a contest!` });
                    return;
                }
                defender.hp -= dmg;
                const dunkGBoost = attacker.dunking > 90 ? 0.08 : 0;
                const wobGiannis = rng() < (spec.wobblyChance + dunkGBoost);
                if (wobGiannis) { defender.statuses.wobbly = spec.wobblyDuration; defender.wobblyDmg = spec.wobblyDmg; }
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🦌 ${attacker.name} takes one dribble... EURO STEP! THUNDEROUS SLAM! ${dmg} damage!`
                        + (wobGiannis ? ` ${defender.name} just got posterized on national TV! 😤` : ""),
                });
                break;
            }
            /* ── Wilt: 100-Point Explosion ── */
            case "wilt": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `💯 ${attacker.name} goes to work in the post... denied! Great defense!` });
                    return;
                }
                defender.hp -= dmg;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `💯 ${attacker.name} unleashes the 100-POINT EXPLOSION! Bucket after bucket after bucket! ${dmg} damage! UNSTOPPABLE!`,
                });
                break;
            }
            /* ── Magic: Showtime No-Look ── */
            case "magic": {
                defender.statuses.cantSee = spec.inkDuration;
                defender.inkAccDebuff = spec.accuracyDebuff;
                const { dmg: dmgMagic } = calcDamage(attacker, defender, rng, spec.multiplier || 1.6);
                defender.hp -= dmgMagic;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg: dmgMagic,
                    text: `✨ SHOWTIME! ${attacker.name} leads the break, no-look pass off the backboard TO HIMSELF! Baby hook — ${dmgMagic} damage! ${defender.name} is completely lost on defense! 🔒`,
                });
                break;
            }
            /* ── Bird: Trash Talk Triple ── */
            case "bird": {
                defender.statuses.cantSee = spec.inkDuration;
                defender.inkAccDebuff = spec.accuracyDebuff;
                const { dmg: dmgBird } = calcDamage(attacker, defender, rng, spec.multiplier || 1.8);
                defender.hp -= dmgBird;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg: dmgBird,
                    text: `🐦 ${attacker.name} tells ${defender.name} EXACTLY where he's shooting from... DRAINS IT! ${dmgBird} damage! ${defender.name} is SHOOK! 🗣️`,
                });
                break;
            }
            /* ── Durant: 7-Foot Pullup ── */
            case "durant": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🔫 ${attacker.name} rises for the mid-range... front rim! Rare miss from the Slim Reaper.` });
                    return;
                }
                defender.hp -= dmg;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🔫 THE SLIM REAPER! ${attacker.name} rises to his full 7 feet and drains the mid-range over ${defender.name}! Unblockable! ${dmg} damage!`,
                });
                break;
            }
            /* ── Iverson: Killer Crossover ── */
            case "iverson": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, 0.9);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `⛓️ ${attacker.name} goes between the legs... steps back... misses! Still looked cool though.` });
                    return;
                }
                defender.hp -= dmg;
                defender.statuses.giggles = spec.giggleDuration;
                defender.giggleDmg = spec.giggleDmg;
                defender.giggleSpdDebuff = spec.spdDebuffPerTick;
                defender.giggleDefDebuff = spec.defDebuffPerTick;
                if (envId === "streetball") { defender.giggleDmg += 3; }
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `⛓️ THE CROSSOVER! ${attacker.name} sends ${defender.name} STUMBLING! Hit 'em with the hesitation, the cross, the pull-up! ${dmg} damage! ${defender.name}'s ankles are BROKEN! 🩼`
                        + (envId === "streetball" ? " The crowd on the sideline is going crazy!" : ""),
                });
                break;
            }
            /* ── Hakeem: Dream Shake ── */
            case "hakeem": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🕌 ${attacker.name} goes into the Dream Shake... double pump... rolled off! Close!` });
                    return;
                }
                defender.hp -= dmg;
                const dizzyHakeem = rng() < spec.dizzyChance;
                if (dizzyHakeem) defender.statuses.dizzy = 1;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg,
                    text: `🕌 THE DREAM SHAKE! ${attacker.name} pump fakes, spins, pump fakes AGAIN, up-and-under reverse layup! ${dmg} damage! BEAUTIFUL!`
                        + (dizzyHakeem ? ` ${defender.name} is dizzy — doesn't know which way is up! 😵` : ""),
                });
                break;
            }
            /* ── Duncan: Bank Shot ── */
            case "duncan": {
                const { dmg, missed } = calcDamage(attacker, defender, rng, spec.multiplier);
                if (missed) {
                    log.push({ type: "miss", actor: attacker.name, target: defender.name,
                        text: `🏦 ${attacker.name} goes to the glass... won't go! That almost never happens.` });
                    return;
                }
                defender.hp -= dmg;
                const isCritDuncan = rng() < (spec.critBonus || 0.25);
                const bonusDmg = isCritDuncan ? Math.round(dmg * 0.3) : 0;
                if (bonusDmg > 0) defender.hp -= bonusDmg;
                log.push({
                    type: "special", actor: attacker.name, target: defender.name,
                    ability: spec.name, dmg: dmg + bonusDmg,
                    text: `🏦 ${attacker.name} — off the glass, GOOD! The Big Fundamental with the automatic bank shot! ${dmg + bonusDmg} damage!`
                        + (isCritDuncan ? " Perfect angle! BANKED IT IN!" : ""),
                });
                break;
            }
        }
    }

    /* ───────────── Upset detection ─────────────────────────── */

    function calcUpset(idA, idB, winnerId) {
        const pA = AB_DATA.ANIMALS[idA];
        const pB = AB_DATA.ANIMALS[idB];
        const ratingA = pA.scoring + pA.defense + pA.iq;
        const ratingB = pB.scoring + pB.defense + pB.iq;
        const favoriteId = ratingA >= ratingB ? idA : idB;
        const diff = Math.abs(ratingA - ratingB);

        if (winnerId !== favoriteId && diff > 0) {
            const flames = Math.min(5, Math.max(1, Math.ceil(diff / 20)));
            return { isUpset: true, flames, ratingDiff: diff, favoriteId };
        }
        return { isUpset: false, flames: 0, ratingDiff: diff, favoriteId };
    }

    /* ───────────── Main simulation entry-point ────────────── */

    function simulate(idA, idB, envId) {
        const seed = makeSeed(idA, idB, envId);
        const rng  = mulberry32(seed);

        // Spread into plain objects so all stats are own properties (no getter issues)
        const a = { ...AB_DATA.applyEnvironment(idA, envId) };
        const b = { ...AB_DATA.applyEnvironment(idB, envId) };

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
            roundLog.push({ type: "round", round, text: `🏀 Quarter ${round}! Ball is tipped!` });

            const first  = a.speed >= b.speed ? a : b;
            const second = first === a ? b : a;

            tickStatusEffects(first, roundLog, rng);
            if (first.hp <= 0) { lastAction = roundLog[roundLog.length - 1]; fullLog.push(...roundLog); break; }
            tickStatusEffects(second, roundLog, rng);
            if (second.hp <= 0) { lastAction = roundLog[roundLog.length - 1]; fullLog.push(...roundLog); break; }

            executeTurn(first, second, round, envId, rng, roundLog);
            if (second.hp <= 0) { lastAction = roundLog[roundLog.length - 1]; fullLog.push(...roundLog); break; }

            executeTurn(second, first, round, envId, rng, roundLog);
            if (first.hp <= 0) { lastAction = roundLog[roundLog.length - 1]; fullLog.push(...roundLog); break; }

            const drainA = 5 + Math.round(rng() * 3);
            const drainB = 5 + Math.round(rng() * 3);
            a.stamina = Math.max(0, a.stamina - drainA);
            b.stamina = Math.max(0, b.stamina - drainB);

            if (a.specialCooldown > 0) a.specialCooldown--;
            if (b.specialCooldown > 0) b.specialCooldown--;
            if (a.statuses.cantSee > 0) a.statuses.cantSee--;
            if (b.statuses.cantSee > 0) b.statuses.cantSee--;

            fullLog.push(...roundLog);
        }

        let winner, loser;
        if (a.hp <= 0 && b.hp <= 0) {
            winner = resolveWinner(a, b, rng); loser = winner === a ? b : a;
        } else if (a.hp <= 0) {
            winner = b; loser = a;
        } else if (b.hp <= 0) {
            winner = a; loser = b;
        } else {
            winner = resolveWinner(a, b, rng); loser = winner === a ? b : a;
            fullLog.push({ type: "timeout", text: `⏰ Buzzer beater! ${winner.name} had more left in the tank and takes it!` });
        }

        const finalBlow = buildFinalBlow(winner, loser, lastAction, envId);
        fullLog.push(finalBlow);

        const upsetInfo = calcUpset(idA, idB, winner.id);

        return {
            winner: { ...winner },
            loser:  { ...loser },
            winnerOriginal: AB_DATA.applyEnvironment(winner.id, envId),
            loserOriginal:  AB_DATA.applyEnvironment(loser.id, envId),
            environment: envId,
            log: fullLog,
            finalBlow,
            seed,
            upset: upsetInfo,
        };
    }

    function resolveWinner(a, b, rng) {
        if (a.hp    !== b.hp)    return a.hp    > b.hp    ? a : b;
        if (a.speed !== b.speed) return a.speed > b.speed ? a : b;
        if (a.iq    !== b.iq)    return a.iq    > b.iq    ? a : b;
        return rng() < 0.5 ? a : b;
    }

    function buildFinalBlow(winner, loser, lastAction, envId) {
        const FINAL_MOVES = {
            jordan:  { verb: "hits the championship-winning fadeaway over", noun: "the most iconic shot in basketball history" },
            lebron:  { verb: "throws down a chase-down block then a transition slam on", noun: "a vintage LeBron moment" },
            curry:   { verb: "drains a half-court buzzer-beater over", noun: "the deepest three you've ever seen" },
            shaq:    { verb: "dunks so hard the backboard shatters on", noun: "a Shaq-level destruction" },
            kobe:    { verb: "hits the cold-blooded step-back dagger over", noun: "a pure Mamba Mentality finish" },
            giannis: { verb: "euro-steps from the free-throw line and slams it on", noun: "a Greek Freak highlight-reel dunk" },
            wilt:    { verb: "scores the 100th point of the night on", noun: "a historic 100-point performance" },
            magic:   { verb: "throws the no-look pass of a lifetime and finishes over", noun: "the ultimate Showtime moment" },
            bird:    { verb: "calls his shot and drains it right in the face of", noun: "the most disrespectful shot ever" },
            durant:  { verb: "rises up for the unblockable 7-foot pullup over", noun: "a pure Slim Reaper finish" },
            iverson: { verb: "crosses over and steps over", noun: "the nastiest crossover ever seen" },
            hakeem:  { verb: "dream-shakes into an up-and-under on", noun: "the most beautiful post move ever" },
            duncan:  { verb: "banks in the game-winner off the glass over", noun: "a Big Fundamental finish" },
        };

        const move = FINAL_MOVES[winner.id] || { verb: "outplays", noun: "an amazing move" };

        return {
            type: "final",
            winner: winner.name, winnerId: winner.id, winnerEmoji: winner.emoji || "🏆",
            loser: loser.name,   loserId: loser.id,   loserEmoji: loser.emoji || "😴",
            environment: envId,
            verb: move.verb, noun: move.noun,
            text: `🏆 GAME OVER! ${winner.name} ${move.verb} ${loser.name} with ${move.noun}! ${loser.name} tips their hat — "Good game." 🤝`,
        };
    }

    return { simulate, makeSeed };
})();
