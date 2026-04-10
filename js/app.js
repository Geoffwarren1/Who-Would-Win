/**
 * app.js — Main UI controller (NBA v2).
 * Wires up dropdowns, buttons, results rendering, daily mode, streaks, and share.
 */

(() => {
    "use strict";

    /* ───────────── DOM references ─────────────────────────── */

    const $animalA   = document.getElementById("animalA");
    const $animalB   = document.getElementById("animalB");
    const $env       = document.getElementById("env");
    const $battleBtn = document.getElementById("battleBtn");
    const $randomBtn = document.getElementById("randomBtn");
    const $warning   = document.getElementById("warning");

    const $cardA    = document.getElementById("cardA");
    const $cardB    = document.getElementById("cardB");
    const $preCards = document.getElementById("preCards");

    const $results      = document.getElementById("results");
    const $postCards    = document.getElementById("postCards");
    const $postCardW    = document.getElementById("postCardW");
    const $postCardL    = document.getElementById("postCardL");
    const $battleLog    = document.getElementById("battleLog");
    const $storySection = document.getElementById("storySection");
    const $illustration = document.getElementById("illustration");
    const $illustCanvas = document.getElementById("illustCanvas");
    const $seedDisplay  = document.getElementById("seedDisplay");
    const $rulesContent = document.getElementById("rulesContent");
    const $rulesToggle  = document.getElementById("rulesToggle");
    const $resultBanner = document.getElementById("resultBanner");

    // v2 elements
    const $streakCount   = document.getElementById("streakCount");
    const $longestStreak = document.getElementById("longestStreak");
    const $dailyPlayerA  = document.getElementById("dailyPlayerA");
    const $dailyPlayerB  = document.getElementById("dailyPlayerB");
    const $dailyEnvLine  = document.getElementById("dailyEnvLine");
    const $dailyBtn      = document.getElementById("dailyBtn");
    const $upsetBadge    = document.getElementById("upsetBadge");
    const $shareSection  = document.getElementById("shareSection");
    const $shareBtn      = document.getElementById("shareBtn");
    const $shareFeedback = document.getElementById("shareFeedback");

    /* ───────────── Stat config ─────────────────────────────── */

    const STAT_LABELS = {
        scoring:  "🔥 Scoring",
        shooting: "🎯 Shooting",
        defense:  "🛡️ Defense",
        speed:    "⚡ Speed",
        dunking:  "💪 Dunking",
        iq:       "🧠 IQ",
    };

    const DOMAIN_LABELS = {
        allround: "🏀 All-Around",
        shooter:  "🎯 Sharpshooter",
        bigman:   "🦍 Big Man",
    };

    function tierClass(val) {
        if (val >= 95) return "tier-s";
        if (val >= 85) return "tier-a";
        if (val >= 70) return "tier-b";
        return "tier-c";
    }

    /* ───────────── Populate dropdowns ─────────────────────── */

    function populateSelects() {
        const players = AB_DATA.animalIds();
        const envs    = AB_DATA.environmentIds();

        for (const id of players) {
            const a = AB_DATA.ANIMALS[id];
            $animalA.add(new Option(`${a.emoji} ${a.name}`, id));
            $animalB.add(new Option(`${a.emoji} ${a.name}`, id));
        }
        for (const id of envs) {
            const e = AB_DATA.ENVIRONMENTS[id];
            $env.add(new Option(`${e.emoji} ${e.name}`, id));
        }
    }

    /* ───────────── Player photo HTML ───────────────────────── */

    function photoHtml(player) {
        const fallback = `<div class="player-photo-fallback" style="display:none">${player.jersey || player.emoji}</div>`;
        if (!player.photo) {
            return `<div class="player-photo-wrap">
                      <div class="player-photo-fallback">${player.jersey || player.emoji}</div>
                    </div>`;
        }
        return `<div class="player-photo-wrap">
                  <img class="player-photo" src="${player.photo}" alt="${player.name}"
                       onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                  ${fallback}
                </div>`;
    }

    /* ───────────── Pre-battle card rendering ───────────────── */

    function renderCard(container, playerId, envId, label) {
        if (!playerId || !envId) {
            container.innerHTML = `<div class="card-body"><p class="card-placeholder">Select a player and setting to see stats</p></div>`;
            return;
        }

        const base      = AB_DATA.ANIMALS[playerId];
        const breakdown = AB_DATA.getModifierBreakdown(playerId, envId);
        const stats     = ["scoring", "shooting", "defense", "speed", "dunking", "iq"];

        let barsHtml = "";
        for (const s of stats) {
            const b        = breakdown[s];
            const tier     = tierClass(b.modified);
            const pctClass = b.pct > 0 ? "buff" : b.pct < 0 ? "nerf" : "";
            const pctText  = b.pct !== 0
                ? `<span class="mod ${pctClass}">${b.pct > 0 ? "+" : ""}${b.pct}%</span>`
                : "";
            const barWidth  = Math.min(100, b.modified);
            const fillClass = pctClass || tier;
            barsHtml += `
                <div class="stat-row">
                    <span class="stat-label">${STAT_LABELS[s]}</span>
                    <span class="stat-badge ${tier}">${b.modified}</span>
                    <div class="stat-bar-track">
                        <div class="stat-bar-fill ${fillClass}" style="width:${barWidth}%"></div>
                    </div>
                    ${pctText}
                </div>`;
        }

        container.innerHTML = `
            ${photoHtml(base)}
            <div class="card-body">
                <div class="card-header">${label}</div>
                <span class="era-badge">${base.era_tag || ""}</span>
                <h3 class="card-name">${base.emoji} ${base.name}</h3>
                <p class="card-domain">${DOMAIN_LABELS[base.domain] || base.domain}</p>
                <p class="card-lore">${base.lore}</p>
                ${barsHtml}
                <div class="card-special">
                    <strong>⭐ ${base.special.name}</strong>
                    <p>${base.special.desc}</p>
                </div>
            </div>`;
    }

    /* ───────────── Post-battle card (compact) ─────────────── */

    function renderPostCard(container, player, label, isWinner) {
        const stats = ["scoring", "shooting", "defense", "speed", "dunking", "iq"];
        const maxHp = player.maxHp || 100;
        const base  = AB_DATA.ANIMALS[player.id];

        const hpPct = Math.min(100, Math.max(0, (player.hp / maxHp) * 100));
        const hpLow = player.hp < maxHp * 0.25;

        let barsHtml = `
            <div class="stat-row">
                <span class="stat-label">❤️ HP</span>
                <span class="stat-val">${Math.max(0, Math.round(player.hp))}</span>
                <div class="stat-bar-track">
                    <div class="stat-bar-fill ${hpLow ? "critical" : isWinner ? "winner" : "loser"}" style="width:${hpPct}%"></div>
                </div>
            </div>`;

        for (const s of stats) {
            const val      = Math.max(0, player[s] || 0);
            const tier     = tierClass(val);
            const barWidth = Math.min(100, val);
            barsHtml += `
                <div class="stat-row">
                    <span class="stat-label">${STAT_LABELS[s]}</span>
                    <span class="stat-badge ${isWinner ? tier : "tier-c"}">${val}</span>
                    <div class="stat-bar-track">
                        <div class="stat-bar-fill ${isWinner ? "winner" : "loser"}" style="width:${barWidth}%"></div>
                    </div>
                </div>`;
        }

        const icon = isWinner ? "🏆" : "🤝";
        container.innerHTML = `
            ${base ? photoHtml(base) : ""}
            <div class="card-body">
                <div class="card-header ${isWinner ? "winner-header" : "loser-header"}">${icon} ${label}</div>
                ${base ? `<span class="era-badge">${base.era_tag || ""}</span>` : ""}
                <h3 class="card-name">${player.name}</h3>
                ${barsHtml}
            </div>`;
    }

    /* ───────────── Battle log rendering ───────────────────── */

    function renderBattleLog(log) {
        let html = "";
        for (const entry of log) {
            let cls = "log-" + entry.type;
            if (entry.type === "final") cls += " log-final";
            html += `<div class="log-entry ${cls}">${entry.text}</div>`;
        }
        $battleLog.innerHTML = html;
    }

    /* ───────────── Story rendering ────────────────────────── */

    function renderStory(paragraphs) {
        $storySection.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join("");
    }

    /* ───────────── Rules panel ────────────────────────────── */

    function renderRules() {
        let html = "";
        for (const envId of AB_DATA.environmentIds()) {
            const env = AB_DATA.ENVIRONMENTS[envId];
            html += `<h4>${env.emoji} ${env.name}</h4><ul>`;
            for (const rule of env.rules) html += `<li>${rule}</li>`;
            html += `</ul>`;
        }
        html += `<h4>⭐ Signature Moves</h4><ul>`;
        for (const id of AB_DATA.animalIds()) {
            const a = AB_DATA.ANIMALS[id];
            html += `<li><strong>${a.emoji} ${a.name}:</strong> ${a.special.name} — ${a.special.desc}</li>`;
        }
        html += `</ul>`;
        $rulesContent.innerHTML = html;
    }

    /* ───────────── Upset badge ─────────────────────────────── */

    function showUpsetBadge(upsetInfo, winnerName) {
        if (!upsetInfo?.isUpset) { $upsetBadge.style.display = "none"; return; }
        const flames = "🔥".repeat(upsetInfo.flames);
        $upsetBadge.style.display = "flex";
        $upsetBadge.innerHTML = `<span class="upset-badge-inner">${flames} UPSET — ${winnerName} wins! ${flames}</span>`;
    }

    /* ───────────── Share button ────────────────────────────── */

    function showShareButton(matchup, result) {
        $shareSection.style.display = "flex";
        $shareFeedback.style.display = "none";

        $shareBtn.onclick = () => {
            const text = AB_DAILY.getShareText(matchup, result);
            if (navigator.share) {
                navigator.share({ title: "Who Would Win?", text })
                    .catch(() => copyToClipboard(text));
            } else {
                copyToClipboard(text);
            }
        };
    }

    function copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => showCopied()).catch(() => clipboardFallback(text));
        } else {
            clipboardFallback(text);
        }
    }

    function clipboardFallback(text) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); showCopied(); } catch (_) {}
        document.body.removeChild(ta);
    }

    function showCopied() {
        $shareFeedback.style.display = "inline";
        setTimeout(() => { $shareFeedback.style.display = "none"; }, 3000);
    }

    /* ───────────── Duplicate warning ──────────────────────── */

    function checkWarning() {
        if ($animalA.value && $animalB.value && $animalA.value === $animalB.value) {
            $warning.textContent = "🤔 Same player mirror match! They'll battle themselves!";
            $warning.style.display = "block";
        } else {
            $warning.style.display = "none";
        }
    }

    /* ───────────── Main battle flow ───────────────────────── */

    function runBattle() {
        const idA   = $animalA.value;
        const idB   = $animalB.value;
        const envId = $env.value;
        if (!idA || !idB || !envId) return;

        const result = AB_SIM.simulate(idA, idB, envId);

        $results.style.display = "block";

        showUpsetBadge(result.upset, result.winner.name);

        $resultBanner.innerHTML = `🏆 <strong>${result.winner.name}</strong> defeats <strong>${result.loser.name}</strong>! Game over!`;
        $resultBanner.className = "result-banner";

        renderPostCard($postCardW, result.winner, `${result.winner.name} (Winner)`, true);
        renderPostCard($postCardL, result.loser,  `${result.loser.name} (GG)`, false);
        $postCards.style.display = "grid";

        renderBattleLog(result.log);
        renderStory(AB_STORY.generate(result));

        AB_ILLUST.draw($illustCanvas, result);
        $illustration.style.display = "block";

        $seedDisplay.textContent = `Matchup seed: ${result.seed}`;

        const matchup = { playerA: idA, playerB: idB, env: envId };
        AB_DAILY.recordResult(matchup, result.winner.id);
        updateStreakDisplay();
        showShareButton(matchup, result);

        $results.scrollIntoView({ behavior: "smooth" });
    }

    /* ───────────── Daily Mode ──────────────────────────────── */

    function initDailyMode() {
        const today   = AB_DAILY.getTodayStr();
        const matchup = AB_DAILY.getDailyMatchup(today);
        const pA      = AB_DATA.ANIMALS[matchup.playerA];
        const pB      = AB_DATA.ANIMALS[matchup.playerB];
        const env     = AB_DATA.ENVIRONMENTS[matchup.env];

        $dailyPlayerA.textContent = `${pA.emoji} ${pA.name}`;
        $dailyPlayerB.textContent = `${pB.emoji} ${pB.name}`;
        $dailyEnvLine.textContent = `${env.emoji} ${env.name}`;

        $dailyBtn.addEventListener("click", () => {
            $animalA.value = matchup.playerA;
            $animalB.value = matchup.playerB;
            $env.value     = matchup.env;
            updateCards();
            checkWarning();
            runBattle();
        });

        updateStreakDisplay();
    }

    function updateStreakDisplay() {
        const state = AB_DAILY.loadState();
        $streakCount.textContent = `🔥 ${state.streak}`;
        $longestStreak.textContent = state.longestStreak > 1 ? `Best: ${state.longestStreak}` : "";
    }

    /* ───────────── Randomize ──────────────────────────────── */

    function randomize() {
        const players = AB_DATA.animalIds();
        const envs    = AB_DATA.environmentIds();

        const a = players[Math.floor(Math.random() * players.length)];
        let   b = players[Math.floor(Math.random() * players.length)];
        while (b === a) b = players[Math.floor(Math.random() * players.length)];
        const e = envs[Math.floor(Math.random() * envs.length)];

        $animalA.value = a;
        $animalB.value = b;
        $env.value     = e;

        updateCards();
        checkWarning();
    }

    /* ───────────── Card update on selection change ─────────── */

    function updateCards() {
        const envId = $env.value;
        renderCard($cardA, $animalA.value, envId, "🅰️ Player One");
        renderCard($cardB, $animalB.value, envId, "🅱️ Player Two");
        $preCards.style.display = ($animalA.value || $animalB.value) ? "grid" : "none";
    }

    /* ───────────── Event listeners ─────────────────────────── */

    $battleBtn.addEventListener("click", runBattle);
    $randomBtn.addEventListener("click", () => { randomize(); runBattle(); });
    $animalA.addEventListener("change",  () => { updateCards(); checkWarning(); });
    $animalB.addEventListener("change",  () => { updateCards(); checkWarning(); });
    $env.addEventListener("change", updateCards);
    $rulesToggle.addEventListener("click", () => {
        const open = $rulesContent.style.display === "block";
        $rulesContent.style.display = open ? "none" : "block";
        $rulesToggle.textContent = open ? "▶ How Does It Work?" : "▼ Hide the Rules";
    });

    /* ───────────── Init ───────────────────────────────────── */

    populateSelects();
    renderRules();
    updateCards();
    initDailyMode();
})();
