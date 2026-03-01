/**
 * story.js — Kid-friendly narrative generator.
 * Simple words, short sentences, silly tone, reads like a fun bedtime story.
 */

// eslint-disable-next-line no-unused-vars
const AB_STORY = (() => {
    "use strict";

    const ENV_INTROS = {
        ocean: [
            "Splish splash! Way out in the big blue ocean, the waves were rolling and the fish were watching. Something exciting was about to happen!",
            "Deep in the ocean where the water is blue and sparkly, two animals were getting ready to play the biggest game ever!",
        ],
        desert: [
            "It was super duper hot! The sun was shining on the sandy desert, and even the cactuses were sweating. Two animals walked into the sand...",
            "In the middle of the sandy desert, where it's so hot you could fry an egg on a rock, two brave animals showed up ready to play!",
        ],
        rainforest: [
            "In the big green rainforest, the trees were SO tall you couldn't see the top! Monkeys were watching from the branches, and colorful birds flew everywhere!",
            "Welcome to the jungle! It was warm and wet, with vines and flowers everywhere. Something fun was about to happen between two amazing animals!",
        ],
    };

    const ENV_FLAVOR = {
        ocean:      "the splashy waves",
        desert:     "the hot sandy ground",
        rainforest: "the big leafy jungle",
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
                `${w.name} was SO much faster! With ${w.spd} speed points compared to ${l.name}'s ${l.spd}, ` +
                `${w.name} was always zooming around first. ${l.name} could barely keep up!`
            );
        }

        const wOrig = result.winnerOriginal;
        if (wOrig.def >= 70) {
            moments.push(
                `${w.name} was super tough! With a toughness of ${wOrig.def}, every bonk and bump barely ` +
                `did anything. It was like bumping into a fluffy brick wall!`
            );
        }

        if (l.sta <= 5 && wOrig.sta >= 60) {
            moments.push(
                `${l.name} got SO tired! They ran out of energy while ${w.name} still had ` +
                `plenty of juice left. That's what happens when you run out of steam!`
            );
        }

        if (wOrig.atk > l.atk + 20) {
            moments.push(
                `${w.name} was way stronger! With ${wOrig.atk} power, every bonk was a BIG bonk! ` +
                `${l.name} felt every single one!`
            );
        }

        if (w.int >= 85) {
            moments.push(
                `${w.name} is one smart cookie! With ${w.int} smarts, ${w.name} always knew ` +
                `exactly what ${l.name} was going to do next. Like a game of chess, but with animals!`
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

        // 2) Meet the animals!
        const wAnimal = AB_DATA.ANIMALS[winner.id];
        const lAnimal = AB_DATA.ANIMALS[loser.id];
        paragraphs.push(
            `On one side was ${wAnimal.emoji} ${winner.name} — ${wAnimal.lore.toLowerCase()} ` +
            `On the other side was ${lAnimal.emoji} ${loser.name} — ${lAnimal.lore.toLowerCase()} ` +
            `Both animals took a deep breath. Ready... set... GO!`
        );

        // 3) Environment impact
        paragraphs.push(buildEnvironmentParagraph(result));

        // 4) Special ability moment
        const events = mineEvents(log);
        if (events.specials.length > 0) {
            const firstSpecial = events.specials[0];
            paragraphs.push(
                `Then something really cool happened! ${firstSpecial.actor} used their special move — ` +
                `${firstSpecial.ability}! ${firstSpecial.text.replace(/^[^\s]+ /, "")} ` +
                `The crowd of watching animals went "Woooow!"`
            );
        }

        // 5) Two attribute-driven moments
        const moments = describeStatMoment(result);
        if (moments.length >= 2) {
            paragraphs.push(moments[0]);
            paragraphs.push(moments[1]);
        } else if (moments.length === 1) {
            paragraphs.push(moments[0]);
            paragraphs.push(
                `Round after round, ${winner.name} kept going strong! ` +
                `${loser.name} tried really hard, but ${winner.name} was just having a better day.`
            );
        } else {
            paragraphs.push(
                `${winner.name} was doing great! Every round, they bonked and booped ` +
                `while ${loser.name} tried their very best to keep up.`
            );
            paragraphs.push(
                `Both animals were getting tired, but ${winner.name} had a little more left in the tank. ` +
                `Sometimes the game just goes your way!`
            );
        }

        // 6) Status effects
        if (events.statuses.length > 0) {
            const effectTypes = [...new Set(events.statuses.map(e => e.effect))];
            const totalDmg = events.statuses.reduce((sum, e) => sum + (e.dmg || 0), 0);
            paragraphs.push(
                `Some really funny stuff happened during the game! There were ${effectTypes.join(" and ")} ` +
                `effects everywhere! ${events.statuses[0].target} lost ${totalDmg} hearts total just from ` +
                `all the silly effects. That's a LOT of hearts!`
            );
        }

        // 7) The big finish!
        paragraphs.push(
            `And then... the BIG FINISH! ${finalBlow.winner} ${finalBlow.verb} ${finalBlow.loser}! ` +
            `It was ${finalBlow.noun} — the most amazing move of the whole game! ` +
            `${finalBlow.loser} tumbled over and said "Good game, friend!" ` +
            `Then both animals high-fived (or high-pawed, or high-finned) and went to get ice cream together. 🍦 The End!`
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

        const STAT_NAMES = { hp: "hearts", atk: "power", def: "toughness", spd: "speed", sta: "energy" };

        let text = `The ${env.name.toLowerCase()} changed things up! `;

        if (wBuffs.length > 0) {
            text += `${winner.name} got a boost — their ${wBuffs.map(([s]) => STAT_NAMES[s]).join(" and ")} went UP! `;
        }
        if (wNerfs.length > 0) {
            text += `But ${winner.name}'s ${wNerfs.map(([s]) => STAT_NAMES[s]).join(" and ")} went down a little. `;
        }
        if (lNerfs.length > 0) {
            text += `${loser.name} had it even tougher — their ${lNerfs.map(([s]) => STAT_NAMES[s]).join(" and ")} dropped! `;
        }
        text += `That's what makes the place you play SO important!`;

        return text;
    }

    return { generate };
})();
