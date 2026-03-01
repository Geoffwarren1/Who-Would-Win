/**
 * illustration.js — Kid-friendly "Final Moment" canvas illustration.
 *
 * Bright colors, sparkles, stars, hearts, and happy animals.
 * No violence — the winner celebrates and the loser waves "good game!"
 */

// eslint-disable-next-line no-unused-vars
const AB_ILLUST = (() => {
    "use strict";

    const W = 700;
    const H = 380;

    /* ───────────── Environment backgrounds ────────────────── */

    function drawOcean(ctx) {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#40b0ff");
        grad.addColorStop(0.5, "#2090dd");
        grad.addColorStop(1, "#1070bb");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Friendly waves
        ctx.strokeStyle = "rgba(255,255,255,0.3)";
        ctx.lineWidth = 3;
        for (let i = 0; i < 8; i++) {
            const y = 35 + i * 44;
            ctx.beginPath();
            for (let x = 0; x < W; x += 4) {
                ctx.lineTo(x, y + Math.sin((x + i * 40) * 0.025) * 14);
            }
            ctx.stroke();
        }

        // Bubbles
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        for (let i = 0; i < 25; i++) {
            const bx = (i * 137 + 23) % W;
            const by = (i * 89 + 11) % H;
            const r = 3 + (i % 5) * 2;
            ctx.beginPath();
            ctx.arc(bx, by, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Fish
        drawFish(ctx, 580, 280, "#ffcc00");
        drawFish(ctx, 100, 320, "#ff7777");
        drawFish(ctx, 400, 100, "#77ff77");
    }

    function drawFish(ctx, x, y, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(x, y, 12, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 12, y);
        ctx.lineTo(x + 20, y - 6);
        ctx.lineTo(x + 20, y + 6);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(x - 5, y - 2, 2, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawDesert(ctx) {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#ffcc44");
        grad.addColorStop(0.4, "#ffaa33");
        grad.addColorStop(1, "#ee8822");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Happy sun
        ctx.fillStyle = "#ffe066";
        ctx.beginPath();
        ctx.arc(W - 80, 65, 45, 0, Math.PI * 2);
        ctx.fill();
        // Sun rays
        ctx.strokeStyle = "#ffe066";
        ctx.lineWidth = 4;
        for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(W - 80 + Math.cos(angle) * 50, 65 + Math.sin(angle) * 50);
            ctx.lineTo(W - 80 + Math.cos(angle) * 65, 65 + Math.sin(angle) * 65);
            ctx.stroke();
        }
        // Sun face
        ctx.fillStyle = "#333";
        ctx.beginPath();
        ctx.arc(W - 90, 58, 4, 0, Math.PI * 2);
        ctx.arc(W - 70, 58, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#333";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(W - 80, 68, 14, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Dunes
        ctx.fillStyle = "#dd7722";
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 2) {
            ctx.lineTo(x, H - 50 + Math.sin(x * 0.007) * 35 + Math.sin(x * 0.02) * 10);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();

        // Cactus
        drawCactus(ctx, 120, H - 90);
        drawCactus(ctx, 560, H - 80);
    }

    function drawCactus(ctx, x, y) {
        ctx.fillStyle = "#44aa44";
        ctx.fillRect(x - 6, y, 12, 50);
        ctx.fillRect(x - 22, y + 12, 16, 8);
        ctx.fillRect(x - 22, y + 4, 8, 16);
        ctx.fillRect(x + 6, y + 18, 16, 8);
        ctx.fillRect(x + 14, y + 10, 8, 16);
    }

    function drawRainforest(ctx) {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, "#228833");
        grad.addColorStop(0.5, "#33aa44");
        grad.addColorStop(1, "#227733");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Tree trunks
        ctx.fillStyle = "#5c3a1e";
        const trunks = [30, 180, 500, 660];
        for (const tx of trunks) {
            ctx.fillRect(tx - 14, 0, 28, H);
        }

        // Leaves (big colorful circles)
        const leafColors = ["#33cc55", "#44dd66", "#22bb44", "#55ee77"];
        for (let i = 0; i < 30; i++) {
            ctx.fillStyle = leafColors[i % leafColors.length];
            const cx = (i * 97 + 13) % W;
            const cy = (i * 31 + 7) % 90;
            const r = 22 + (i % 5) * 10;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.fill();
        }

        // Flowers
        drawFlower(ctx, 350, 310, "#ff6699");
        drawFlower(ctx, 250, 340, "#ffcc33");
        drawFlower(ctx, 460, 330, "#cc66ff");

        // Ground
        ctx.fillStyle = "#1a5522";
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 3) {
            ctx.lineTo(x, H - 20 + Math.sin(x * 0.03) * 6);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
    }

    function drawFlower(ctx, x, y, color) {
        const petals = 5;
        for (let i = 0; i < petals; i++) {
            const angle = (i / petals) * Math.PI * 2;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x + Math.cos(angle) * 8, y + Math.sin(angle) * 8, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = "#ffee00";
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    }

    /* ───────────── Animal drawings (cute style) ───────────── */

    function drawAnimal(ctx, animalId, x, y, scale, flipped, isLoser) {
        ctx.save();
        ctx.translate(x, y);
        if (flipped) ctx.scale(-1, 1);
        ctx.scale(scale, scale);

        if (isLoser) {
            ctx.rotate(0.12);
            ctx.globalAlpha = 0.8;
        }

        switch (animalId) {
            case "lion":    drawLion(ctx, isLoser); break;
            case "tiger":   drawTiger(ctx, isLoser); break;
            case "orca":    drawOrca(ctx, isLoser); break;
            case "octopus": drawOctopus(ctx, isLoser); break;
            case "bear":    drawBear(ctx, isLoser); break;
            case "mamba":   drawMamba(ctx, isLoser); break;
        }

        ctx.restore();
    }

    function drawLion(ctx, hurt) {
        // Mane (golden circle)
        ctx.fillStyle = "#e8a020";
        ctx.beginPath();
        ctx.arc(0, -10, 42, 0, Math.PI * 2);
        ctx.fill();

        // Body
        ctx.fillStyle = "#f0b840";
        ctx.beginPath();
        ctx.ellipse(40, 15, 50, 28, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.fillStyle = "#f0b840";
        ctx.beginPath();
        ctx.arc(0, -10, 28, 0, Math.PI * 2);
        ctx.fill();

        // Ears
        ctx.fillStyle = "#e8a020";
        ctx.beginPath();
        ctx.arc(-18, -32, 10, 0, Math.PI * 2);
        ctx.arc(18, -32, 10, 0, Math.PI * 2);
        ctx.fill();

        // Eyes (big cute eyes)
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-10, -14, 7, 0, Math.PI * 2);
        ctx.arc(10, -14, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(-9, -13, 4, 0, Math.PI * 2);
        ctx.arc(11, -13, 4, 0, Math.PI * 2);
        ctx.fill();
        // Eye sparkle
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-7, -15, 2, 0, Math.PI * 2);
        ctx.arc(13, -15, 2, 0, Math.PI * 2);
        ctx.fill();

        // Smile
        ctx.strokeStyle = "#222";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -4, 10, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Nose
        ctx.fillStyle = "#cc7733";
        ctx.beginPath();
        ctx.arc(0, -8, 4, 0, Math.PI * 2);
        ctx.fill();

        // Legs
        ctx.fillStyle = "#f0b840";
        for (const lx of [15, 30, 55, 70]) {
            ctx.fillRect(lx - 5, 38, 10, 22);
        }

        // Tail with tuft
        ctx.strokeStyle = "#f0b840";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(85, 10);
        ctx.quadraticCurveTo(105, -10, 100, -22);
        ctx.stroke();
        ctx.fillStyle = "#e8a020";
        ctx.beginPath();
        ctx.arc(100, -24, 7, 0, Math.PI * 2);
        ctx.fill();

        if (hurt) drawDizzyStars(ctx, 0, -50);
    }

    function drawTiger(ctx, hurt) {
        // Body
        ctx.fillStyle = "#ff8830";
        ctx.beginPath();
        ctx.ellipse(35, 12, 55, 26, 0, 0, Math.PI * 2);
        ctx.fill();

        // Stripes
        ctx.strokeStyle = "#662200";
        ctx.lineWidth = 3;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(5 + i * 13, -8);
            ctx.lineTo(8 + i * 13, 28);
            ctx.stroke();
        }

        // Head
        ctx.fillStyle = "#ff8830";
        ctx.beginPath();
        ctx.arc(-5, -8, 26, 0, Math.PI * 2);
        ctx.fill();

        // Ears
        ctx.beginPath();
        ctx.arc(-20, -28, 9, 0, Math.PI * 2);
        ctx.arc(10, -28, 9, 0, Math.PI * 2);
        ctx.fill();

        // White cheeks
        ctx.fillStyle = "#ffe8d0";
        ctx.beginPath();
        ctx.ellipse(-5, 2, 14, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        // Big cute eyes
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-14, -12, 7, 0, Math.PI * 2);
        ctx.arc(4, -12, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(-13, -11, 4, 0, Math.PI * 2);
        ctx.arc(5, -11, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-11, -13, 2, 0, Math.PI * 2);
        ctx.arc(7, -13, 2, 0, Math.PI * 2);
        ctx.fill();

        // Nose + smile
        ctx.fillStyle = "#cc5533";
        ctx.beginPath();
        ctx.arc(-5, -3, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#222";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-5, 2, 8, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Legs
        ctx.fillStyle = "#ff8830";
        for (const lx of [10, 25, 50, 65]) {
            ctx.fillRect(lx - 5, 34, 10, 24);
        }

        if (hurt) drawDizzyStars(ctx, -5, -45);
    }

    function drawOrca(ctx, hurt) {
        // Body
        ctx.fillStyle = "#2a2a3e";
        ctx.beginPath();
        ctx.ellipse(0, 0, 68, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        // White belly
        ctx.fillStyle = "#f0f0f0";
        ctx.beginPath();
        ctx.ellipse(5, 10, 48, 16, 0, 0, Math.PI);
        ctx.fill();

        // Dorsal fin
        ctx.fillStyle = "#2a2a3e";
        ctx.beginPath();
        ctx.moveTo(-5, -28);
        ctx.lineTo(8, -55);
        ctx.lineTo(18, -28);
        ctx.closePath();
        ctx.fill();

        // Eye patch
        ctx.fillStyle = "#f0f0f0";
        ctx.beginPath();
        ctx.ellipse(-28, -8, 14, 9, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Big cute eye
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-28, -8, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(-27, -7, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-25, -9, 2, 0, Math.PI * 2);
        ctx.fill();

        // Smile
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-40, 2, 10, -0.3, 0.8);
        ctx.stroke();

        // Flipper
        ctx.fillStyle = "#2a2a3e";
        ctx.beginPath();
        ctx.moveTo(-18, 18);
        ctx.lineTo(-38, 38);
        ctx.lineTo(-8, 26);
        ctx.closePath();
        ctx.fill();

        // Tail
        ctx.beginPath();
        ctx.moveTo(63, -2);
        ctx.lineTo(88, -18);
        ctx.lineTo(78, 0);
        ctx.lineTo(88, 16);
        ctx.lineTo(63, 2);
        ctx.closePath();
        ctx.fill();

        if (hurt) drawDizzyStars(ctx, -28, -30);
    }

    function drawOctopus(ctx, hurt) {
        const body = "#dd55aa";

        // Tentacles (wiggly and fun)
        ctx.strokeStyle = body;
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        const tentAngles = [-2.4, -1.8, -1.2, -0.6, 0.6, 1.2, 1.8, 2.4];
        for (const angle of tentAngles) {
            ctx.beginPath();
            ctx.moveTo(Math.cos(angle) * 18, 12 + Math.sin(angle) * 5);
            ctx.quadraticCurveTo(
                Math.cos(angle) * 38 + Math.sin(angle * 3) * 12,
                28 + Math.abs(Math.sin(angle)) * 14,
                Math.cos(angle) * 55,
                15 + Math.sin(angle) * 10 + 38
            );
            ctx.stroke();
        }

        // Head
        ctx.fillStyle = body;
        ctx.beginPath();
        ctx.ellipse(0, -8, 26, 30, 0, 0, Math.PI * 2);
        ctx.fill();

        // Big cute eyes
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-12, -8, 9, 0, Math.PI * 2);
        ctx.arc(12, -8, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(-11, -7, 5, 0, Math.PI * 2);
        ctx.arc(13, -7, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-9, -10, 3, 0, Math.PI * 2);
        ctx.arc(15, -10, 3, 0, Math.PI * 2);
        ctx.fill();

        // Big smile
        ctx.strokeStyle = "#222";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 2, 12, 0.2, Math.PI - 0.2);
        ctx.stroke();

        if (hurt) drawDizzyStars(ctx, 0, -45);
    }

    function drawBear(ctx, hurt) {
        const fur = "#8B5E3C";

        // Body (big and round)
        ctx.fillStyle = fur;
        ctx.beginPath();
        ctx.ellipse(28, 10, 56, 38, 0, 0, Math.PI * 2);
        ctx.fill();

        // Belly
        ctx.fillStyle = "#b8845a";
        ctx.beginPath();
        ctx.ellipse(28, 18, 32, 22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Head
        ctx.fillStyle = fur;
        ctx.beginPath();
        ctx.arc(-12, -10, 30, 0, Math.PI * 2);
        ctx.fill();

        // Ears
        ctx.beginPath();
        ctx.arc(-30, -34, 13, 0, Math.PI * 2);
        ctx.arc(6, -34, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#b8845a";
        ctx.beginPath();
        ctx.arc(-30, -34, 7, 0, Math.PI * 2);
        ctx.arc(6, -34, 7, 0, Math.PI * 2);
        ctx.fill();

        // Muzzle
        ctx.fillStyle = "#d4a574";
        ctx.beginPath();
        ctx.ellipse(-12, 2, 16, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Nose
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.ellipse(-12, -2, 6, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Big cute eyes
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-24, -14, 7, 0, Math.PI * 2);
        ctx.arc(0, -14, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(-23, -13, 4, 0, Math.PI * 2);
        ctx.arc(1, -13, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-21, -15, 2, 0, Math.PI * 2);
        ctx.arc(3, -15, 2, 0, Math.PI * 2);
        ctx.fill();

        // Smile
        ctx.strokeStyle = "#222";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-12, 4, 10, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Legs
        ctx.fillStyle = fur;
        for (const lx of [2, 18, 45, 60]) {
            ctx.fillRect(lx - 7, 42, 14, 25);
        }

        if (hurt) drawDizzyStars(ctx, -12, -50);
    }

    function drawMamba(ctx, hurt) {
        // Bright green body
        ctx.strokeStyle = "#33aa33";
        ctx.lineWidth = 14;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-55, 18);
        ctx.bezierCurveTo(-25, -28, 5, 38, 35, -8);
        ctx.bezierCurveTo(55, -36, 65, 8, 80, -3);
        ctx.stroke();

        // Lighter belly
        ctx.strokeStyle = "#66dd66";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(-55, 20);
        ctx.bezierCurveTo(-25, -26, 5, 40, 35, -6);
        ctx.bezierCurveTo(55, -34, 65, 10, 80, -1);
        ctx.stroke();

        // Head
        ctx.fillStyle = "#33aa33";
        ctx.beginPath();
        ctx.ellipse(-60, 20, 14, 9, -0.3, 0, Math.PI * 2);
        ctx.fill();

        // Big cute eye
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-65, 16, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(-64, 15, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(-62, 13, 2, 0, Math.PI * 2);
        ctx.fill();

        // Smile
        ctx.strokeStyle = "#222";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(-62, 22, 5, 0.2, Math.PI - 0.2);
        ctx.stroke();

        // Tongue
        ctx.strokeStyle = "#ff6688";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-74, 20);
        ctx.lineTo(-82, 16);
        ctx.moveTo(-74, 20);
        ctx.lineTo(-82, 24);
        ctx.stroke();

        if (hurt) drawDizzyStars(ctx, -60, -2);
    }

    /* ───────────── Fun effects (not violent!) ─────────────── */

    function drawDizzyStars(ctx, x, y) {
        ctx.fillStyle = "#ffdd00";
        for (let i = 0; i < 5; i++) {
            const sx = x - 20 + i * 10;
            const sy = y + Math.sin(i * 1.3) * 6;
            drawStar(ctx, sx, sy, 5, 3);
        }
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

    function drawCelebration(ctx, winnerId, x, y) {
        ctx.save();
        ctx.translate(x, y);

        // Big sparkle burst
        const sparkleColors = ["#ffdd00", "#ff66aa", "#66ddff", "#66ff66", "#ff8833", "#dd66ff"];
        for (let i = 0; i < 18; i++) {
            const angle = (i / 18) * Math.PI * 2;
            const len = 18 + (i % 3) * 12;
            ctx.fillStyle = sparkleColors[i % sparkleColors.length];
            const sx = Math.cos(angle) * len;
            const sy = Math.sin(angle) * len;
            drawStar(ctx, sx, sy, 6, 3);
        }

        // Hearts
        ctx.fillStyle = "#ff4466";
        drawHeart(ctx, -25, -30, 10);
        drawHeart(ctx, 20, -35, 8);
        drawHeart(ctx, 30, -20, 6);

        // "YAY!"
        ctx.fillStyle = "#ffdd00";
        ctx.font = "bold 26px 'Comic Sans MS', cursive, sans-serif";
        ctx.textAlign = "center";
        ctx.strokeStyle = "#cc6600";
        ctx.lineWidth = 3;
        ctx.strokeText("YAY!", 0, -42);
        ctx.fillText("YAY!", 0, -42);

        ctx.restore();
    }

    function drawHeart(ctx, x, y, size) {
        ctx.save();
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(0, size * 0.3);
        ctx.bezierCurveTo(-size, -size * 0.5, -size * 0.5, -size * 1.2, 0, -size * 0.5);
        ctx.bezierCurveTo(size * 0.5, -size * 1.2, size, -size * 0.5, 0, size * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    /* ───────────── Label drawing ──────────────────────────── */

    function drawLabels(ctx, winner, loser, env) {
        // Title banner (rainbow!)
        const titleGrad = ctx.createLinearGradient(0, 0, W, 0);
        titleGrad.addColorStop(0, "rgba(255,100,100,0.8)");
        titleGrad.addColorStop(0.33, "rgba(255,200,50,0.8)");
        titleGrad.addColorStop(0.66, "rgba(100,200,255,0.8)");
        titleGrad.addColorStop(1, "rgba(200,100,255,0.8)");
        ctx.fillStyle = titleGrad;
        ctx.fillRect(0, 0, W, 40);

        ctx.fillStyle = "#fff";
        ctx.font = "bold 18px 'Comic Sans MS', cursive, sans-serif";
        ctx.textAlign = "center";
        ctx.strokeStyle = "rgba(0,0,0,0.4)";
        ctx.lineWidth = 3;
        ctx.strokeText(`⭐ THE BIG FINISH — ${env.name.toUpperCase()} ⭐`, W / 2, 28);
        ctx.fillText(`⭐ THE BIG FINISH — ${env.name.toUpperCase()} ⭐`, W / 2, 28);

        // Winner label
        ctx.fillStyle = "rgba(50,200,80,0.85)";
        roundRect(ctx, 8, H - 42, 185, 34, 10);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.font = "bold 15px 'Comic Sans MS', cursive, sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(`🏆 ${winner.name} WINS!`, 18, H - 18);

        // Loser label
        ctx.fillStyle = "rgba(100,100,100,0.7)";
        roundRect(ctx, W - 193, H - 42, 185, 34, 10);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.textAlign = "right";
        ctx.fillText(`${loser.name} says GG! 🤝`, W - 18, H - 18);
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

        // 1) Bright environment background
        switch (environment) {
            case "ocean":      drawOcean(ctx); break;
            case "desert":     drawDesert(ctx); break;
            case "rainforest": drawRainforest(ctx); break;
        }

        // 2) Loser (right side, smaller, with dizzy stars)
        drawAnimal(ctx, loser.id, W - 190, H / 2 + 20, 1.0, true, true);

        // 3) Winner (left side, bigger, happy!)
        drawAnimal(ctx, winner.id, 180, H / 2 + 10, 1.3, false, false);

        // 4) Celebration effects (sparkles, hearts, YAY!)
        drawCelebration(ctx, winner.id, W / 2 + 20, H / 2 - 10);

        // 5) Labels
        drawLabels(ctx, winner, loser, env);
    }

    return { draw, W, H };
})();
