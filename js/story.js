/**
 * story.js — NBA narrative generator.
 * Basketball color commentary, broadcast energy, real hoops language.
 */

// eslint-disable-next-line no-unused-vars
const AB_STORY = (() => {
    "use strict";

    const ENV_INTROS = {
        playoffs: [
            "The arena is electric. 20,000 fans on their feet, towels waving, the floor vibrating with energy. This is playoff basketball — where legends are made and pretenders are exposed.",
            "The spotlight is on. Confetti is loaded in the rafters for whoever comes out on top. The stakes couldn't be higher. This is what these two have worked their entire careers for.",
        ],
        streetball: [
            "The blacktop is scorching. Chain nets rattle in the breeze. A crowd three-deep is pressed against the fence, phones out, waiting for someone to get embarrassed. This is streetball — no refs, no fouls, all handles.",
            "Rucker Park. The Mecca of streetball. Legends have been made on this court — and tonight, two of the greatest are about to go at it. The DJ cuts the music. It's time.",
        ],
        three_on_three: [
            "Half-court. One ball. Make-it-take-it rules. The pace is relentless, the space is tight, and there's nowhere to hide. This format exposes weaknesses and rewards the versatile.",
            "3-on-3 under the lights. The shot clock is short, the court is small, and every possession matters. No hiding behind teammates here — it's skill vs. skill, will vs. will.",
        ],
        prime_years: [
            "Time collapses. Both players are pulled to the peak of their powers — the version that haunts defenders' nightmares and fills highlight reels. No injuries. No decline. Just pure, peak basketball.",
            "The basketball gods have arranged something special. Both players at their absolute best — the version that made you fall in love with the game. Prime vs. prime. Let's settle this.",
        ],
    };

    const ENV_FLAVOR = {
        playoffs:      "the playoff stage",
        streetball:    "the blacktop",
        three_on_three:"the half-court",
        prime_years:   "peak form",
    };

    function pick(arr, idx) {
        return arr[Math.abs(idx) % arr.length];
    }

    function describeStatMoment(result) {
        const w = result.winner;
        const l = result.loser;
        const moments = [];

        if (w.spd > l.spd + 15) {
            moments.push(
                `${w.name} was just too quick. With ${w.spd} athleticism compared to ${l.name}'s ${l.spd}, ` +
                `${w.name} was always getting to their spot first, blowing by on drives, and recovering on defense. ` +
                `${l.name} couldn't stay in front.`
            );
        }

        const wOrig = result.winnerOriginal;
        if (wOrig.def >= 78) {
            moments.push(
                `${w.name} was locking in on the defensive end. With a defensive IQ of ${wOrig.def}, every shot ` +
                `was contested, every drive was cut off. ${l.name} had to work for every single bucket.`
            );
        }

        if (l.sta <= 5 && wOrig.sta >= 60) {
            moments.push(
                `${l.name} was gassed. Hands on knees, legs heavy, shots falling short. Meanwhile ${w.name} still had ` +
                `a full tank — that's what elite conditioning looks like. Stamina won this one.`
            );
        }

        if (wOrig.atk > l.atk + 15) {
            moments.push(
                `${w.name} was simply the better scorer. With a ${wOrig.atk} scoring rating, every isolation ` +
                `was a bucket waiting to happen. ${l.name} had no answer for that kind of offensive firepower.`
            );
        }

        if (w.int >= 90) {
            moments.push(
                `${w.name}'s basketball IQ was the X-factor. With ${w.int} BBIQ, ${w.name} was reading the defense ` +
                `like a book — always a step ahead, always making the right play. Can't teach that kind of court vision.`
            );
        }

        return moments;
    }

    function mineEvents(log) {
        return {
            specials: log.filter(e => e.type === "special"),
            crits:    log.filter(e => e.type === "crit"),
            statuses: log.filter(e => e.type === "status"),
            misses:   log.filter(e => e.type === "miss"),
            stuns:    log.filter(e => e.type === "stun"),
        };
    }

    function generate(result) {
        const { winner, loser, environment, log, finalBlow, seed } = result;
        const env = AB_DATA.ENVIRONMENTS[environment];
        const paragraphs = [];

        // 1) Scene setting
        paragraphs.push(pick(ENV_INTROS[environment], seed));

        // 2) Introductions
        const wPlayer = AB_DATA.ANIMALS[winner.id];
        const lPlayer = AB_DATA.ANIMALS[loser.id];
        paragraphs.push(
            `In one corner: ${wPlayer.emoji} ${winner.name} — ${wPlayer.lore.toLowerCase()} ` +
            `In the other: ${lPlayer.emoji} ${loser.name} — ${lPlayer.lore.toLowerCase()} ` +
            `The ref hands over the ball. Let's see who's really about that life.`
        );

        // 3) Environment impact
        paragraphs.push(buildEnvironmentParagraph(result));

        // 4) Special ability highlight
        const events = mineEvents(log);
        if (events.specials.length > 0) {
            const firstSpecial = events.specials[0];
            paragraphs.push(
                `Then came the moment everyone was waiting for. ${firstSpecial.actor} pulled out their signature move — ` +
                `the ${firstSpecial.ability}! ${firstSpecial.text.replace(/^[^\s]+ /, "")} ` +
                `The crowd lost their minds.`
            );
        }

        // 5) Two stat-driven moments
        const moments = describeStatMoment(result);
        if (moments.length >= 2) {
            paragraphs.push(moments[0]);
            paragraphs.push(moments[1]);
        } else if (moments.length === 1) {
            paragraphs.push(moments[0]);
            paragraphs.push(
                `Possession after possession, ${winner.name} kept building the lead. ` +
                `${loser.name} fought hard, but ${winner.name} was just in a different zone tonight.`
            );
        } else {
            paragraphs.push(
                `${winner.name} was cooking. Scoring from everywhere — the post, the mid-range, the three-point line. ` +
                `${loser.name} gave everything they had, but it wasn't enough.`
            );
            paragraphs.push(
                `Both players were leaving it all on the floor, but ${winner.name} had that extra gear. ` +
                `Sometimes greatness just shows up — and tonight, it wore ${winner.name}'s jersey.`
            );
        }

        // 6) Status effects
        if (events.statuses.length > 0) {
            const effectTypes = [...new Set(events.statuses.map(e => e.effect))];
            const totalDmg = events.statuses.reduce((sum, e) => sum + (e.dmg || 0), 0);
            paragraphs.push(
                `The damage piled up from more than just shot-making. ${effectTypes.join(" and ")} ` +
                `effects took their toll — ${events.statuses[0].target} lost ${totalDmg} HP total from ` +
                `lingering effects. That's the kind of damage that changes games.`
            );
        }

        // 7) The finish
        paragraphs.push(
            `And then — the dagger. ${finalBlow.winner} ${finalBlow.verb} ${finalBlow.loser}! ` +
            `It was ${finalBlow.noun}. The arena erupted. ` +
            `${finalBlow.loser} walked over, dapped up ${finalBlow.winner}, and said "Good game." ` +
            `Respect. That's what greatness looks like. 🤝`
        );

        return paragraphs;
    }

    function buildEnvironmentParagraph(result) {
        const { winner, loser, environment } = result;
        const env = AB_DATA.ENVIRONMENTS[environment];
        const wBreak = AB_DATA.getModifierBreakdown(winner.id, environment);
        const lBreak = AB_DATA.getModifierBreakdown(loser.id, environment);

        const wBuffs  = Object.entries(wBreak).filter(([, v]) => v.pct > 0);
        const wNerfs  = Object.entries(wBreak).filter(([, v]) => v.pct < 0);
        const lNerfs  = Object.entries(lBreak).filter(([, v]) => v.pct < 0);

        const STAT_NAMES = { hp: "durability", atk: "scoring", def: "defense", spd: "athleticism", sta: "stamina" };

        let text = `The ${env.name.toLowerCase()} setting changed the matchup. `;

        if (wBuffs.length > 0) {
            text += `${winner.name} got a boost — their ${wBuffs.map(([s]) => STAT_NAMES[s]).join(" and ")} went UP. `;
        }
        if (wNerfs.length > 0) {
            text += `But ${winner.name}'s ${wNerfs.map(([s]) => STAT_NAMES[s]).join(" and ")} took a hit. `;
        }
        if (lNerfs.length > 0) {
            text += `${loser.name} had it worse — their ${lNerfs.map(([s]) => STAT_NAMES[s]).join(" and ")} dropped. `;
        }
        text += `Context matters. Where you play changes how you play.`;

        return text;
    }

    return { generate };
})();
