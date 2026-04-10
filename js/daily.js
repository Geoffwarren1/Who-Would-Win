/**
 * daily.js — Daily matchup, streak tracking, and share text.
 *
 * Inspired by HoopGrids: one matchup per day, consecutive-day streaks,
 * shareable results for the group chat.
 */

// eslint-disable-next-line no-unused-vars
const AB_DAILY = (() => {
    "use strict";

    const STORAGE_KEY = "wwwDailyState_v2";

    /* ───────────── Date helpers ────────────────────────────── */

    function getTodayStr() {
        // Eastern Time (UTC-5, no DST handling for simplicity)
        const now = new Date();
        const etMs = now.getTime() + (now.getTimezoneOffset() - 300) * 60000;
        const et = new Date(etMs);
        return et.toISOString().slice(0, 10); // "YYYY-MM-DD"
    }

    function getYesterdayStr(todayStr) {
        const d = new Date(todayStr + "T12:00:00Z");
        d.setUTCDate(d.getUTCDate() - 1);
        return d.toISOString().slice(0, 10);
    }

    /* ───────────── Daily matchup (date-seeded) ─────────────── */

    function getDailyMatchup(dateStr) {
        const playerIds = Object.keys(AB_DATA.ANIMALS);
        const envIds    = Object.keys(AB_DATA.ENVIRONMENTS);

        // Simple reproducible hash of the date string
        let hash = 0;
        for (let i = 0; i < dateStr.length; i++) {
            hash = ((hash * 31) + dateStr.charCodeAt(i)) >>> 0;
        }

        const idxA = hash % playerIds.length;
        // Offset by a prime so idxB is reliably different
        let idxB = ((hash >>> 4) + 7) % playerIds.length;
        if (idxB === idxA) idxB = (idxB + 1) % playerIds.length;
        const idxEnv = (hash >>> 8) % envIds.length;

        return {
            playerA: playerIds[idxA],
            playerB: playerIds[idxB],
            env:     envIds[idxEnv],
            date:    dateStr,
        };
    }

    /* ───────────── localStorage state ──────────────────────── */

    function loadState() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultState();
        } catch (_) {
            return defaultState();
        }
    }

    function saveState(state) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    }

    function defaultState() {
        return {
            streak: 0,
            longestStreak: 0,
            lastPlayedDate: null,
            todayPlayed: false,
            todayResult: null,
            history: [],
        };
    }

    /* ───────────── Record a result ──────────────────────────── */

    function recordResult(matchup, winnerId) {
        const state = loadState();
        const today = getTodayStr();

        if (state.lastPlayedDate === today) return state; // already played today

        const yesterday = getYesterdayStr(today);
        state.streak = state.lastPlayedDate === yesterday ? state.streak + 1 : 1;
        state.longestStreak = Math.max(state.streak, state.longestStreak);
        state.lastPlayedDate = today;
        state.todayPlayed = true;
        state.todayResult = { matchup, winnerId, playedAt: Date.now() };

        state.history.unshift({ date: today, ...matchup, winnerId });
        if (state.history.length > 30) state.history.pop();

        saveState(state);
        return state;
    }

    /* ───────────── Share text generator ────────────────────── */

    function getShareText(matchup, result) {
        const today    = getTodayStr();
        const state    = loadState();
        const playerA  = AB_DATA.ANIMALS[matchup.playerA];
        const playerB  = AB_DATA.ANIMALS[matchup.playerB];
        const winner   = AB_DATA.ANIMALS[result.winner.id];
        const env      = AB_DATA.ENVIRONMENTS[matchup.env];
        const isUpset  = result.upset?.isUpset;
        const flames   = isUpset ? "🔥".repeat(result.upset.flames) : "";

        const lines = [
            `🏀 Who Would Win? — ${today}`,
            `${playerA.emoji} ${playerA.name} vs ${playerB.emoji} ${playerB.name}`,
            isUpset
                ? `${flames} UPSET! ${winner.emoji} ${winner.name} wins in ${env.name}!`
                : `${winner.emoji} ${winner.name} wins in ${env.name}!`,
            state.streak > 1 ? `🔥 ${state.streak}-day streak` : "Day 1 of a new streak",
            `Settle your debate: geoffwarren1.github.io/Who-Would-Win`,
        ];

        return lines.join("\n");
    }

    /* ───────────── Check if already played today ───────────── */

    function hasPlayedToday() {
        return loadState().lastPlayedDate === getTodayStr();
    }

    return {
        getTodayStr,
        getDailyMatchup,
        loadState,
        saveState,
        recordResult,
        getShareText,
        hasPlayedToday,
    };
})();
