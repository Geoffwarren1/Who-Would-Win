/**
 * app.js — Main UI controller (NBA version).
 * Wires up dropdowns, buttons, and results rendering.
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

    const $cardA       = document.getElementById("cardA");
    const $cardB       = document.getElementById("cardB");
    const $preCards    = document.getElementById("preCards");

    const $results       = document.getElementById("results");
    const $postCards     = document.getElementById("postCards");
    const $postCardW     = document.getElementById("postCardW");
    const $postCardL     = document.getElementById("postCardL");
    const $battleLog     = document.getElementById("battleLog");
    const $storySection  = document.getElementById("storySection");
    const $illustration  = document.getElementById("illustration");
    const $illustCanvas  = document.getElementById("illustCanvas");
    const $seedDisplay   = document.getElementById("seedDisplay");
    const $rulesContent  = document.getElementById("rulesContent");
    const $rulesToggle   = document.getElementById("rulesToggle");
    const $resultBanner  = document.getElementById("resultBanner");

    /* ───────────── NBA stat labels ────────────────────────── */

    const STAT_LABELS = {
        hp:  "❤️ HP",
        atk: "🔥 Scoring",
        def: "🛡️ Defense",
        spd: "⚡ Speed",
        sta: "🔋 Stamina",
    };

    const DOMAIN_LABELS = {
        allround: "🏀 All-Around",
        shooter:  "🎯 Sharpshooter",
        bigman:   "🦍 Big Man",
    };

    /* ───────────── Populate dropdowns ─────────────────────── */

    function populateSelects() {
        const players = AB_DATA.animalIds();
        const envs    = AB_DATA.environmentIds();

        for (const id of players) {
            const a = AB_DATA.ANIMALS[id];
            const optA = new Option(`${a.emoji} ${a.name}`, id);
            const optB = new Option(`${a.emoji} ${a.name}`, id);
            $animalA.add(optA);
            $animalB.add(optB);
        }
        for (const id of envs) {
            const e = AB_DATA.ENVIRONMENTS[id];
            const opt = new Option(`${e.emoji} ${e.name}`, id);
            $env.add(opt);
        }
    }

    /* ───────────── Attribute card rendering ────────────────── */

    function renderCard(container, playerId, envId, label) {
        if (!playerId || !envId) {
            container.innerHTML = `<p class="card-placeholder">Select a player and setting to see stats</p>`;
            return;
        }

        const base     = AB_DATA.ANIMALS[playerId];
        const modified = AB_DATA.applyEnvironment(playerId, envId);
        const breakdown = AB_DATA.getModifierBreakdown(playerId, envId);
        const stats = ["hp", "atk", "def", "spd", "sta"];

        let barsHtml = "";
        for (const s of stats) {
            const b = breakdown[s];
            const pctClass = b.pct > 0 ? "buff" : b.pct < 0 ? "nerf" : "";
            const pctText  = b.pct !== 0 ? `<span class="mod ${pctClass}">${b.pct > 0 ? "+" : ""}${b.pct}%</span>` : "";
            const barWidth = Math.min(100, b.modified);
            barsHtml += `
                <div class="stat-row">
                    <span class="stat-label">${STAT_LABELS[s]}</span>
                    <div class="stat-bar-track">
                        <div class="stat-bar-fill ${pctClass}" style="width:${barWidth}%"></div>
                    </div>
                    <span class="stat-val">${b.modified}</span>
                    ${pctText}
                </div>`;
        }

        container.innerHTML = `
            <div class="card-header">${label}</div>
            <h3 class="card-name">${base.emoji} ${base.name}</h3>
            <p class="card-domain">${DOMAIN_LABELS[base.domain] || base.domain} · 🧠 BBIQ ${base.int}</p>
            <p class="card-lore">${base.lore}</p>
            ${barsHtml}
            <div class="card-special">
                <strong>⭐ ${base.special.name}</strong>
                <p>${base.special.desc}</p>
            </div>`;
    }

    /* ───────────── Post-battle card (compact) ─────────────── */

    function renderPostCard(container, player, label, isWinner) {
        const stats = ["hp", "atk", "def", "spd", "sta"];
        const maxHp = player.maxHp || 100;

        let barsHtml = "";
        for (const s of stats) {
            const val = Math.max(0, player[s]);
            const maxVal = s === "hp" ? maxHp : 100;
            const barWidth = Math.min(100, (val / maxVal) * 100);
            const low = s === "hp" && val < maxHp * 0.25;
            barsHtml += `
                <div class="stat-row">
                    <span class="stat-label">${STAT_LABELS[s]}</span>
                    <div class="stat-bar-track">
                        <div class="stat-bar-fill ${low ? "critical" : isWinner ? "winner" : "loser"}" style="width:${barWidth}%"></div>
                    </div>
                    <span class="stat-val">${Math.max(0, Math.round(val))}</span>
                </div>`;
        }

        const icon = isWinner ? "🏆" : "🤝";
        container.innerHTML = `
            <div class="card-header ${isWinner ? "winner-header" : "loser-header"}">${icon} ${label}</div>
            <h3 class="card-name">${player.name}</h3>
            ${barsHtml}`;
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
        $storySection.innerHTML = paragraphs
            .map(p => `<p>${p}</p>`)
            .join("");
    }

    /* ───────────── Rules panel ────────────────────────────── */

    function renderRules() {
        let html = "";
        for (const envId of AB_DATA.environmentIds()) {
            const env = AB_DATA.ENVIRONMENTS[envId];
            html += `<h4>${env.emoji} ${env.name}</h4><ul>`;
            for (const rule of env.rules) {
                html += `<li>${rule}</li>`;
            }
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
        const idA = $animalA.value;
        const idB = $animalB.value;
        const envId = $env.value;

        if (!idA || !idB || !envId) return;

        const result = AB_SIM.simulate(idA, idB, envId);

        $results.style.display = "block";

        $resultBanner.innerHTML = `🏆 <strong>${result.winner.name}</strong> defeats <strong>${result.loser.name}</strong>! Game over!`;
        $resultBanner.className = "result-banner";

        renderPostCard($postCardW, result.winner, `${result.winner.name} (Winner)`, true);
        renderPostCard($postCardL, result.loser, `${result.loser.name} (GG)`, false);
        $postCards.style.display = "grid";

        renderBattleLog(result.log);

        const paragraphs = AB_STORY.generate(result);
        renderStory(paragraphs);

        AB_ILLUST.draw($illustCanvas, result);
        $illustration.style.display = "block";

        $seedDisplay.textContent = `Matchup seed: ${result.seed}`;

        $results.scrollIntoView({ behavior: "smooth" });
    }

    /* ───────────── Randomize ──────────────────────────────── */

    function randomize() {
        const players = AB_DATA.animalIds();
        const envs    = AB_DATA.environmentIds();

        const a = players[Math.floor(Math.random() * players.length)];
        let b = players[Math.floor(Math.random() * players.length)];
        while (b === a) b = players[Math.floor(Math.random() * players.length)];
        const e = envs[Math.floor(Math.random() * envs.length)];

        $animalA.value = a;
        $animalB.value = b;
        $env.value = e;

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
    $animalA.addEventListener("change", () => { updateCards(); checkWarning(); });
    $animalB.addEventListener("change", () => { updateCards(); checkWarning(); });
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
})();
