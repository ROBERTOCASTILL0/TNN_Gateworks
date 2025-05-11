// Animated flying balls background for hero section
// Balls run away from mouse! Customizable colors and speed
// To remove, just delete this file and the <canvas> from the hero section

document.addEventListener("DOMContentLoaded", function() {
    const canvas = document.getElementById("balls-bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let balls = [];
    const ballColors = ["#18bfef", "#e7c44c", "#fff", "#7e4b99"];
    const BALL_COUNT = 28;
    let mouse = { x: -1000, y: -1000 };
    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);
    resize();
    canvas.addEventListener('mousemove', function(e) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    canvas.addEventListener('mouseleave', function() {
        mouse.x = -1000;
        mouse.y = -1000;
    });
    function randomBall() {
        const r = 18 + Math.random() * 24;
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r,
            dx: (Math.random()-0.5) * 1.5,
            dy: (Math.random()-0.5) * 1.5,
            color: ballColors[Math.floor(Math.random()*ballColors.length)],
            alpha: 0.35 + Math.random()*0.25
        };
    }
    balls = Array.from({length: BALL_COUNT}, randomBall);
    function draw() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        for (let b of balls) {
            // Mouse repulsion
            let dist = Math.hypot(b.x - mouse.x, b.y - mouse.y);
            if (dist < 100) {
                // Accelerate away from mouse
                let angle = Math.atan2(b.y - mouse.y, b.x - mouse.x);
                b.dx += Math.cos(angle) * 0.6;
                b.dy += Math.sin(angle) * 0.6;
                // Limit max speed
                b.dx = Math.max(Math.min(b.dx, 3), -3);
                b.dy = Math.max(Math.min(b.dy, 3), -3);
            } else {
                // Gradually slow down to normal speed
                b.dx *= 0.98;
                b.dy *= 0.98;
                // Keep a minimum drift
                if (Math.abs(b.dx) < 0.5) b.dx += (Math.random()-0.5)*0.05;
                if (Math.abs(b.dy) < 0.5) b.dy += (Math.random()-0.5)*0.05;
            }
            b.x += b.dx;
            b.y += b.dy;
            // Wrap around edges
            if (b.x < -b.r) b.x = canvas.width+b.r;
            if (b.x > canvas.width+b.r) b.x = -b.r;
            if (b.y < -b.r) b.y = canvas.height+b.r;
            if (b.y > canvas.height+b.r) b.y = -b.r;
            ctx.globalAlpha = b.alpha;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, 2*Math.PI);
            ctx.fillStyle = b.color;
            ctx.shadowColor = b.color;
            ctx.shadowBlur = 18;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        ctx.globalAlpha = 1.0;
        requestAnimationFrame(draw);
    }
    draw();
});
