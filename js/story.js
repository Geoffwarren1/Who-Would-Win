/**
 * story.js — NBA narrative generator v2.
 * Basketball color commentary with trash talk, era nostalgia, and upset callouts.
 * Written for the guy who still argues about the 2001 playoffs in the group chat.
 */

// eslint-disable-next-line no-unused-vars
const AB_STORY = (() => {
    "use strict";

    /* ───────────── Scene intros ────────────────────────────── */

    const ENV_INTROS = {
        playoffs: [
            "The arena is electric. 20,000 fans on their feet, towels waving, the floor vibrating with energy. This is playoff basketball — where legends are made and pretenders are exposed.",
            "The spotlight is on. Confetti is loaded in the rafters for whoever comes out on top. The stakes couldn't be higher. This is what these two have worked their entire careers for.",
            "Game 7. 4th quarter. No more series. Every possession is a career moment. The kind of night you tell your kids about.",
        ],
        streetball: [
            "The blacktop is scorching. Chain nets rattle in the breeze. A crowd three-deep is pressed against the fence, phones out, waiting for someone to get embarrassed. This is streetball — no refs, no fouls, all handles.",
            "Rucker Park. The Mecca of streetball. Legends have been made on this court — and tonight, two of the greatest are about to go at it. The DJ cuts the music. It's time.",
            "No refs. No TV deal. Just a basketball, a crowd that's already filming, and two guys who will not back down. This is where reputations get built or buried.",
        ],
        three_on_three: [
            "Half-court. One ball. Make-it-take-it rules. The pace is relentless, the space is tight, and there's nowhere to hide. This format exposes weaknesses and rewards the versatile.",
            "3-on-3 under the lights. The shot clock is short, the court is small, and every possession matters. No hiding behind teammates here — it's skill vs. skill, will vs. will.",
            "Olympics format. Make it, take it. Next bucket wins. Both players know exactly what's at stake. No timeouts. No excuses.",
        ],
        prime_years: [
            "Time collapses. Both players are pulled to the peak of their powers — the version that haunts defenders' nightmares and fills highlight reels. No injuries. No decline. Just pure, peak basketball.",
            "The basketball gods have arranged something special. Both players at their absolute best — the version that made you fall in love with the game. Prime vs. prime. Let's settle this.",
            "We're not talking about current players. We're talking about the version that made your jaw drop. The one you described to your friends the next morning. That version. Tonight.",
        ],
    };

    /* ───────────── Era-aware matchup intros ────────────────── */

    const ERA_MATCHUP_INTROS = {
        "90s_only":   "This is the argument you had in your dorm room in 1998. It never got settled. Until now.",
        "goat_debate": "You've had this debate a hundred times. In the car, in the group chat, at the bar. Tonight it gets settled — at least until someone changes the subject.",
        "classic":    "Your dad would've paid anything to see this matchup. You're getting it for free. Don't waste it.",
    };

    /* ───────────── Trash talk per player ───────────────────── */

    const TRASH_TALK = {
        jordan: [
            "Jordan stares him down with that look. You know the one. The one that ended careers.",
            "MJ points at the basket before he even catches the ball. That level of disrespect takes real confidence.",
            "Jordan dunks and hangs on the rim. The eye contact with the bench is intentional. Pure MJ.",
        ],
        lebron: [
            "LeBron looks at the camera after that move. The King is aware of every moment.",
            "He roars to the crowd. Nobody in the building questions who the best player on the floor is.",
            "Four teams. Four Finals. And he still plays like he has something to prove. Wild.",
        ],
        curry: [
            "Curry does the night-night celebration before the shot even lands. The confidence is unreal.",
            "'Night night.' He baby-hands it to the crowd. They lose their minds.",
            "That shot had no business going in. The range is criminal. It went in anyway.",
        ],
        shaq: [
            "Shaq backs him down, looks at the bench, and shrugs. He's not even trying that hard.",
            "He dunks and holds the rim just to be dramatic. Nobody in the building is mad about it.",
            "'Tell your coach to foul me.' Every coach from 1996 to 2004 got that memo too late.",
        ],
        kobe: [
            "Mamba Mentality means he wanted this possession MORE than you wanted to stop it.",
            "4th quarter. Ball in Kobe's hands. Every single person in the arena knows what's coming. Still can't stop it.",
            "He looks at the defender after that shot. Not a word. Doesn't need to say anything.",
        ],
        giannis: [
            "The Greek Freak from the free-throw line. Same as it ever was. Different as it always is.",
            "He gets to the rim in two steps from half court. Physics has filed a complaint.",
            "Two MVPs before he learned to shoot threes. Now he can. The league is officially not fair.",
        ],
        wilt: [
            "Wilt Chamberlain scored 100 points. In a game. That actually happened.",
            "He plays like the rules are a rough suggestion. Because in his era, they kind of were.",
            "Nobody in his era knew how to stop him. Nobody in any era knows how to stop him.",
        ],
        magic: [
            "He threw that no-look before his defender even blinked. Showtime, baby.",
            "Six-foot-nine playing point guard. Making it look like the easiest thing in the world.",
            "Magic Johnson just makes everyone around him better. Including the fans.",
        ],
        bird: [
            "Bird told the entire bench where the shot was coming from. Then he drained it. Larry Legend.",
            "He's talking trash the whole way down the court. Then he scores. Then he keeps talking.",
            "There is nothing more terrifying in basketball than Larry Bird in the 4th quarter.",
        ],
        durant: [
            "KD steps back from mid-range. Seven feet tall. Jumper straight as a laser.",
            "The Slim Reaper doesn't need to say anything. The buckets speak loud enough.",
            "Contested jumper over a 6'8\" defender. No big deal. Just another Tuesday for Kevin Durant.",
        ],
        iverson: [
            "AI crossed him over so bad the crowd went quiet for a full second before erupting.",
            "Practice? He doesn't talk about practice. He shows up for games and scores 40.",
            "Six feet tall. Pound for pound the toughest player ever. The heart of the city.",
        ],
        hakeem: [
            "The Dream Shake. Nobody — not one person — has ever solved it. Not one.",
            "Hakeem with the footwork. Like a dance recital that ends with a bucket.",
            "Two rings, two Finals MVPs. The most complete center ever. Quietly dominant.",
        ],
        duncan: [
            "Tim Duncan banks it in. He's been doing this for 19 years. Still automatic.",
            "The most boring unstoppable player in history. Bank shot. Game. Repeat.",
            "Five rings. Never dunked to show off once. The Big Fundamental was built different.",
        ],
    };

    const GENERIC_BURNS = [
        "This is the kind of game you describe to your kids someday.",
        "Nobody in the building moved for the last five minutes. Not one person.",
        "Your 2K franchise mode doesn't do justice to what just happened.",
        "This is why the barbershop debate never ends.",
        "If you didn't see this matchup coming, you haven't watched enough basketball.",
    ];

    /* ───────────── Helpers ─────────────────────────────────── */

    function pick(arr, idx) {
        return arr[Math.abs(idx) % arr.length];
    }

    // Returns a trash talk line for the given player id (random-ish via seed)
    function trashTalk(playerId, seed) {
        const lines = TRASH_TALK[playerId] || GENERIC_BURNS;
        return lines[Math.abs(seed) % lines.length];
    }

    function mightInsert(seed, threshold = 0.30) {
        // Deterministic "random" decision — no actual RNG, just seed math
        return (seed % 100) < (threshold * 100);
    }

    /* ───────────── Stat-driven narrative ───────────────────── */

    function describeStatMoment(result) {
        const w    = result.winner;
        const l    = result.loser;
        const wOrig = result.winnerOriginal;
        const lOrig = result.loserOriginal;
        const moments = [];

        if (w.speed > l.speed + 15) {
            moments.push(
                `${w.name} was just too quick. Speed ${w.speed} vs ${l.speed} — ` +
                `${w.name} was always getting to their spot first, blowing by on drives, and recovering on defense. ` +
                `${l.name} couldn't stay in front.`
            );
        }

        if (wOrig.defense >= 78) {
            moments.push(
                `${w.name} was locked in on the defensive end — ${wOrig.defense} defense rating. Every shot ` +
                `was contested, every drive was cut off. ${l.name} had to work for every single bucket.`
            );
        }

        if (l.stamina <= 5 && wOrig.stamina >= 60) {
            moments.push(
                `${l.name} was gassed. Hands on knees, legs heavy, shots falling short. Meanwhile ${w.name} ` +
                `still had a full tank. That's what elite conditioning looks like. Stamina won this one.`
            );
        }

        if (wOrig.scoring > (lOrig.scoring || 0) + 10) {
            moments.push(
                `${w.name} was simply the better scorer tonight — ${wOrig.scoring} scoring rating. Every isolation ` +
                `was a bucket waiting to happen. ${l.name} had no answer for that kind of offensive firepower.`
            );
        }

        if (w.iq >= 90) {
            moments.push(
                `${w.name}'s basketball IQ was the X-factor. ${w.iq} IQ — always a step ahead, ` +
                `always making the right play at the right time. Can't teach that kind of court vision.`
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

    /* ───────────── Main generate function ─────────────────── */

    function generate(result) {
        const { winner, loser, environment, log, finalBlow, seed, upset } = result;
        const env = AB_DATA.ENVIRONMENTS[environment];
        const paragraphs = [];

        // 1) Upset callout (if applicable)
        if (upset?.isUpset) {
            const flames = "🔥".repeat(upset.flames);
            paragraphs.push(
                `${flames} Nobody had this. Not one person in this building had this on their bingo card. ` +
                `${winner.name} just pulled off one of the biggest upsets you'll see. The stat sheets said one thing. ` +
                `${winner.name} didn't care. That's basketball.`
            );
        }

        // 2) Scene setting
        const introArr = ENV_INTROS[environment] || ENV_INTROS.playoffs;
        paragraphs.push(pick(introArr, seed));

        // Era-aware extra intro (for classic matchups)
        const wEra = AB_DATA.ANIMALS[winner.id]?.era_tag || "";
        const lEra = AB_DATA.ANIMALS[loser.id]?.era_tag || "";
        if ((wEra.includes("90s") || lEra.includes("90s")) && (seed % 3 === 0)) {
            paragraphs.push(ERA_MATCHUP_INTROS["goat_debate"]);
        }

        // 3) Introductions
        const wPlayer = AB_DATA.ANIMALS[winner.id];
        const lPlayer = AB_DATA.ANIMALS[loser.id];
        paragraphs.push(
            `In one corner: ${wPlayer.emoji} ${winner.name} — ${wPlayer.lore.toLowerCase()} ` +
            `In the other: ${lPlayer.emoji} ${loser.name} — ${lPlayer.lore.toLowerCase()} ` +
            `The ref hands over the ball. Let's see who's really about that life.`
        );

        // 4) Environment impact
        paragraphs.push(buildEnvironmentParagraph(result));

        // 5) Special ability highlight
        const events = mineEvents(log);
        if (events.specials.length > 0) {
            const firstSpecial = events.specials[0];
            paragraphs.push(
                `Then came the moment everyone was waiting for. ${firstSpecial.actor} pulled out their signature move — ` +
                `the ${firstSpecial.ability}! ${firstSpecial.text.replace(/^[^\s]+ /, "")} ` +
                `The crowd lost their minds.`
            );
        }

        // 6) Trash talk injection (30% chance based on seed)
        if (mightInsert(seed, 0.30)) {
            paragraphs.push(trashTalk(winner.id, seed + 1));
        }

        // 7) Stat-driven moments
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

        // 8) Another trash talk line for the loser (20% chance)
        if (mightInsert(seed + 7, 0.20) && TRASH_TALK[loser.id]) {
            const loserLine = trashTalk(loser.id, seed + 2);
            paragraphs.push(`Meanwhile, ${loser.name} came in ready. ${loserLine} But tonight wasn't their night.`);
        }

        // 9) Status effects damage recap
        if (events.statuses.length > 0) {
            const effectTypes = [...new Set(events.statuses.map(e => e.effect))];
            const totalDmg    = events.statuses.reduce((sum, e) => sum + (e.dmg || 0), 0);
            paragraphs.push(
                `The damage piled up from more than just shot-making. ${effectTypes.join(" and ")} ` +
                `effects took their toll — ${events.statuses[0].target} lost ${totalDmg} HP total from ` +
                `lingering effects. That's the kind of damage that changes games.`
            );
        }

        // 10) The finish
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
        const env    = AB_DATA.ENVIRONMENTS[environment];
        const wBreak = AB_DATA.getModifierBreakdown(winner.id, environment);
        const lBreak = AB_DATA.getModifierBreakdown(loser.id, environment);

        const wBuffs = Object.entries(wBreak).filter(([, v]) => v.pct > 0);
        const wNerfs = Object.entries(wBreak).filter(([, v]) => v.pct < 0);
        const lNerfs = Object.entries(lBreak).filter(([, v]) => v.pct < 0);

        const STAT_NAMES = {
            scoring:  "scoring",
            shooting: "shooting",
            defense:  "defense",
            speed:    "athleticism",
            dunking:  "finishing",
            iq:       "basketball IQ",
        };

        let text = `The ${env.name.toLowerCase()} setting changed the matchup. `;

        if (wBuffs.length > 0) {
            text += `${winner.name} got a boost — their ${wBuffs.map(([s]) => STAT_NAMES[s] || s).join(" and ")} went UP. `;
        }
        if (wNerfs.length > 0) {
            text += `But ${winner.name}'s ${wNerfs.map(([s]) => STAT_NAMES[s] || s).join(" and ")} took a hit. `;
        }
        if (lNerfs.length > 0) {
            text += `${loser.name} had it worse — their ${lNerfs.map(([s]) => STAT_NAMES[s] || s).join(" and ")} dropped. `;
        }
        text += `Context matters. Where you play changes how you play.`;

        return text;
    }

    return { generate };
})();
