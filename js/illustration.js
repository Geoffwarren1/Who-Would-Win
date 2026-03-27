/**
 * illustration.js — NBA "Final Moment" canvas illustration.
 *
 * Basketball court, player silhouettes, winner celebrating.
 */

// eslint-disable-next-line no-unused-vars
const AB_ILLUST = (() => {
    "use strict";

    const W = 700;
    const H = 380;

    /* ───────────── Environment backgrounds ────────────────── */

    function drawPlayoffs(ctx) {
        // Dark arena with spotlight feel
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#0a0a1a");
        grad.addColorStop(0.3, "#141428");
        grad.addColorStop(1, "#1a1a35");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Court floor
        drawCourt(ctx, "#c4813b", "#e8a050");

        // Spotlight effects
        ctx.fillStyle = "rgba(255,180,60,0.06)";
        ctx.beginPath();
        ctx.arc(W / 2, 120, 200, 0, Math.PI * 2);
        ctx.fill();

        // Crowd dots
        drawCrowd(ctx, "#ff4444", "#4488ff");
    }

    function drawStreetball(ctx) {
        // Warm outdoor feel
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#ff8844");
        grad.addColorStop(0.3, "#cc6633");
        grad.addColorStop(1, "#663322");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Blacktop court
        drawCourt(ctx, "#333333", "#444444");

        // Chain link fence suggestion at top
        ctx.strokeStyle = "rgba(180,180,180,0.3)";
        ctx.lineWidth = 1;
        for (let x = 0; x < W; x += 20) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 10, 25);
            ctx.lineTo(x + 20, 0);
            ctx.stroke();
        }

        drawCrowd(ctx, "#ff8800", "#ffcc00");
    }

    function drawThreeOnThree(ctx) {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#1a1a3a");
        grad.addColorStop(0.4, "#22224a");
        grad.addColorStop(1, "#2a2a5a");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        drawCourt(ctx, "#c47830", "#d88840");

        // Neon accent lines
        ctx.strokeStyle = "rgba(0,200,255,0.15)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 180);
        ctx.lineTo(W, 180);
        ctx.stroke();

        drawCrowd(ctx, "#00ccff", "#ff44aa");
    }

    function drawPrimeYears(ctx) {
        // Golden/epic feel
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#1a1000");
        grad.addColorStop(0.4, "#2a1a08");
        grad.addColorStop(1, "#1a1208");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        drawCourt(ctx, "#b8882a", "#d09830");

        // Golden glow
        ctx.fillStyle = "rgba(255,200,50,0.08)";
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, 250, 0, Math.PI * 2);
        ctx.fill();

        // Stars
        ctx.fillStyle = "rgba(255,220,100,0.4)";
        for (let i = 0; i < 30; i++) {
            const sx = (i * 97 + 23) % W;
            const sy = (i * 43 + 11) % 100;
            drawStar(ctx, sx, sy, 3, 1.5);
        }

        drawCrowd(ctx, "#ffcc00", "#ff8844");
    }

    /* ───────────── Court drawing ───────────────────────────── */

    function drawCourt(ctx, floorColor, lineColor) {
        const courtTop = 160;
        const courtH = H - courtTop - 20;

        // Floor
        ctx.fillStyle = floorColor;
        ctx.fillRect(30, courtTop, W - 60, courtH);

        // Court lines
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 2;

        // Outline
        ctx.strokeRect(30, courtTop, W - 60, courtH);

        // Center line
        ctx.beginPath();
        ctx.moveTo(W / 2, courtTop);
        ctx.lineTo(W / 2, courtTop + courtH);
        ctx.stroke();

        // Center circle
        ctx.beginPath();
        ctx.arc(W / 2, courtTop + courtH / 2, 40, 0, Math.PI * 2);
        ctx.stroke();

        // Three-point arcs (simplified)
        ctx.beginPath();
        ctx.arc(70, courtTop + courtH / 2, 80, -Math.PI / 2.5, Math.PI / 2.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(W - 70, courtTop + courtH / 2, 80, Math.PI - Math.PI / 2.5, Math.PI + Math.PI / 2.5);
        ctx.stroke();

        // Baskets
        drawBasket(ctx, 45, courtTop + courtH / 2);
        drawBasket(ctx, W - 45, courtTop + courtH / 2, true);
    }

    function drawBasket(ctx, x, y, flipped) {
        const dir = flipped ? -1 : 1;

        // Backboard
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.fillRect(x - 2, y - 18, 4, 36);

        // Rim
        ctx.strokeStyle = "#ff4400";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x + dir * 12, y, 8, 0, Math.PI * 2);
        ctx.stroke();

        // Net suggestion
        ctx.strokeStyle = "rgba(255,255,255,0.4)";
        ctx.lineWidth = 1;
        for (let i = -6; i <= 6; i += 3) {
            ctx.beginPath();
            ctx.moveTo(x + dir * 12 + i, y + 8);
            ctx.lineTo(x + dir * 12 + i * 0.5, y + 22);
            ctx.stroke();
        }
    }

    function drawCrowd(ctx, color1, color2) {
        // Simplified crowd as colored dots in the upper area
        for (let i = 0; i < 50; i++) {
            const cx = (i * 67 + 11) % W;
            const cy = 20 + (i * 31) % 120;
            const r = 2 + (i % 3);
            ctx.fillStyle = i % 2 === 0 ? color1 : color2;
            ctx.globalAlpha = 0.2 + (i % 5) * 0.05;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    /* ───────────── Player silhouettes ──────────────────────── */

    function drawPlayer(ctx, playerId, x, y, scale, flipped, isLoser) {
        ctx.save();
        ctx.translate(x, y);
        if (flipped) ctx.scale(-1, 1);
        ctx.scale(scale, scale);

        if (isLoser) {
            ctx.rotate(0.08);
            ctx.globalAlpha = 0.7;
        }

        const jersey = getJerseyColor(playerId);
        drawPlayerBody(ctx, jersey, isLoser, playerId);

        ctx.restore();
    }

    function getJerseyColor(id) {
        const colors = {
            jordan:  { primary: "#ce1141", secondary: "#000000" },  // Bulls red
            lebron:  { primary: "#552583", secondary: "#fdb927" },  // Lakers purple
            curry:   { primary: "#1d428a", secondary: "#ffc72c" },  // Warriors blue
            shaq:    { primary: "#552583", secondary: "#fdb927" },  // Lakers
            kobe:    { primary: "#552583", secondary: "#fdb927" },  // Lakers
            giannis: { primary: "#00471b", secondary: "#eee1c6" },  // Bucks green
            wilt:    { primary: "#552583", secondary: "#fdb927" },  // Lakers
            magic:   { primary: "#552583", secondary: "#fdb927" },  // Lakers
            bird:    { primary: "#007a33", secondary: "#ffffff" },  // Celtics green
            durant:  { primary: "#000000", secondary: "#ffffff" },  // Nets
            iverson: { primary: "#006bb6", secondary: "#ed174c" },  // 76ers blue
            hakeem:  { primary: "#ce1141", secondary: "#c4ced4" },  // Rockets
            duncan:  { primary: "#c4ced4", secondary: "#000000" },  // Spurs
        };
        return colors[id] || { primary: "#333333", secondary: "#ffffff" };
    }

    function drawPlayerBody(ctx, jersey, isLoser, playerId) {
        // Determine if player is tall/big
        const isBig = ["shaq", "wilt", "hakeem", "duncan", "giannis"].includes(playerId);
        const isSmall = ["iverson", "curry"].includes(playerId);
        const hScale = isBig ? 1.15 : isSmall ? 0.88 : 1.0;

        ctx.save();
        ctx.scale(1, hScale);

        // Shorts
        ctx.fillStyle = jersey.primary;
        ctx.beginPath();
        ctx.moveTo(-14, 12);
        ctx.lineTo(-18, 38);
        ctx.lineTo(-4, 38);
        ctx.lineTo(0, 18);
        ctx.lineTo(4, 38);
        ctx.lineTo(18, 38);
        ctx.lineTo(14, 12);
        ctx.closePath();
        ctx.fill();

        // Jersey
        ctx.fillStyle = jersey.primary;
        ctx.beginPath();
        ctx.moveTo(-16, -20);
        ctx.lineTo(-22, 0);
        ctx.lineTo(-14, 14);
        ctx.lineTo(14, 14);
        ctx.lineTo(22, 0);
        ctx.lineTo(16, -20);
        ctx.closePath();
        ctx.fill();

        // Jersey number
        ctx.fillStyle = jersey.secondary;
        ctx.font = "bold 14px 'Arial Black', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(getJerseyNumber(playerId), 0, 4);

        // Head
        ctx.fillStyle = "#c68642";
        ctx.beginPath();
        ctx.arc(0, -30, 12, 0, Math.PI * 2);
        ctx.fill();

        // Legs
        ctx.fillStyle = "#c68642";
        ctx.fillRect(-10, 38, 7, 24);
        ctx.fillRect(3, 38, 7, 24);

        // Shoes
        ctx.fillStyle = "#222";
        ctx.fillRect(-12, 60, 10, 5);
        ctx.fillRect(2, 60, 10, 5);

        // Arms
        ctx.strokeStyle = "#c68642";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";

        if (isLoser) {
            // Arms down, dejected
            ctx.beginPath();
            ctx.moveTo(-20, -8);
            ctx.lineTo(-28, 20);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(20, -8);
            ctx.lineTo(28, 20);
            ctx.stroke();
        } else {
            // Arms up, celebrating
            ctx.beginPath();
            ctx.moveTo(-20, -8);
            ctx.lineTo(-32, -30);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(20, -8);
            ctx.lineTo(32, -30);
            ctx.stroke();

            // Basketball in hand
            ctx.fillStyle = "#f47b20";
            ctx.beginPath();
            ctx.arc(32, -34, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#333";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(32, -34, 8, 0, Math.PI * 2);
            ctx.stroke();
            // Ball lines
            ctx.beginPath();
            ctx.moveTo(24, -34);
            ctx.lineTo(40, -34);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(32, -42);
            ctx.lineTo(32, -26);
            ctx.stroke();
        }

        ctx.restore();

        // Sweat drops if loser
        if (isLoser) {
            ctx.fillStyle = "rgba(100,180,255,0.6)";
            ctx.beginPath();
            ctx.arc(-8, -20, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(12, -18, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function getJerseyNumber(id) {
        const numbers = {
            jordan: "23", lebron: "23", curry: "30", shaq: "34",
            kobe: "24", giannis: "34", wilt: "13", magic: "32",
            bird: "33", durant: "35", iverson: "3", hakeem: "34",
            duncan: "21",
        };
        return numbers[id] || "0";
    }

    /* ───────────── Celebration effects ──────────────────────── */

    function drawCelebration(ctx, winnerId, x, y) {
        ctx.save();
        ctx.translate(x, y);

        // Confetti
        const confettiColors = ["#ff4444", "#44aaff", "#ffcc00", "#44dd44", "#ff88cc", "#aa66ff"];
        for (let i = 0; i < 24; i++) {
            const angle = (i / 24) * Math.PI * 2;
            const len = 20 + (i % 4) * 10;
            ctx.fillStyle = confettiColors[i % confettiColors.length];
            const cx = Math.cos(angle) * len;
            const cy = Math.sin(angle) * len;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(angle);
            ctx.fillRect(-3, -1, 6, 2);
            ctx.restore();
        }

        // "W" text
        ctx.fillStyle = "#ffcc00";
        ctx.font = "bold 28px 'Arial Black', sans-serif";
        ctx.textAlign = "center";
        ctx.strokeStyle = "rgba(0,0,0,0.5)";
        ctx.lineWidth = 3;
        ctx.strokeText("W", 0, -40);
        ctx.fillText("W", 0, -40);

        ctx.restore();
    }

    function drawStar(ctx, cx, cy, outerR, innerR) {
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? outerR : innerR;
            const angle = (i / 10) * Math.PI * 2 - Math.PI / 2;
            const x = cx + Math.cos(angle) * r;
            const y = cy + Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
    }

    /* ───────────── Label drawing ──────────────────────────── */

    function drawLabels(ctx, winner, loser, env) {
        // Title banner
        ctx.fillStyle = "rgba(0,0,0,0.7)";
        ctx.fillRect(0, 0, W, 36);

        ctx.fillStyle = "#ffcc00";
        ctx.font = "bold 16px 'Arial Black', sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`🏀 GAME OVER — ${env.name.toUpperCase()} 🏀`, W / 2, 25);

        // Winner label
        ctx.fillStyle = "rgba(0,120,60,0.85)";
        roundRect(ctx, 8, H - 42, 200, 34, 8);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.font = "bold 14px 'Arial Black', sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`🏆 ${winner.name} WINS`, 18, H - 18);

        // Loser label
        ctx.fillStyle = "rgba(80,80,80,0.75)";
        roundRect(ctx, W - 208, H - 42, 200, 34, 8);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.textAlign = "right";
        ctx.fillText(`${loser.name} — GG 🤝`, W - 18, H - 18);
    }

    function roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    /* ───────────── Main draw function ─────────────────────── */

    function draw(canvas, result) {
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");

        const { winner, loser, environment } = result;
        const env = AB_DATA.ENVIRONMENTS[environment];

        // 1) Environment background + court
        switch (environment) {
            case "playoffs":      drawPlayoffs(ctx); break;
            case "streetball":    drawStreetball(ctx); break;
            case "three_on_three":drawThreeOnThree(ctx); break;
            case "prime_years":   drawPrimeYears(ctx); break;
        }

        // 2) Loser (right side, smaller)
        drawPlayer(ctx, loser.id, W - 170, H / 2 + 30, 1.0, true, true);

        // 3) Winner (left side, bigger, celebrating)
        drawPlayer(ctx, winner.id, 180, H / 2 + 20, 1.3, false, false);

        // 4) Celebration
        drawCelebration(ctx, winner.id, W / 2 + 30, H / 2);

        // 5) Labels
        drawLabels(ctx, winner, loser, env);
    }

    return { draw, W, H };
})();
