// Metallic Wave Animation for TnN Gateworks
// Creates a subtle, flowing wave animation with metallic textures in brand colors
// Features gentle interactions with mouse movement

document.addEventListener("DOMContentLoaded", function() {
    const canvas = document.getElementById("wave-bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    // Brand color palette - purples and golds with metallic effect
    const colors = {
        gold: '#FFD700',
        darkGold: '#B89B1F',
        purple: '#7e4b99',
        lightPurple: '#A259E6',
        silver: '#C0C0C0'
    };
    
    let waves = [];
    let mouseX = 0;
    let animationSpeed = 0.04;
    let lastTime = 0;
    
    function resize() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        createWaves();
    }
    
    function createWaves() {
        waves = [];
        const waveCount = 5; // Number of waves
        
        for (let i = 0; i < waveCount; i++) {
            const isGoldWave = i % 2 === 0;
            
            waves.push({
                color: isGoldWave ? 
                    createGradient(colors.gold, colors.darkGold) : 
                    createGradient(colors.purple, colors.lightPurple),
                segments: Math.floor(6 + (canvas.width / 200)),
                points: [],
                amplitude: 15 + (i * 6),
                offset: i * 0.7,
                speed: 0.05 + (i * 0.01),
                phase: Math.random() * Math.PI * 2,
                metallic: true,
                opacity: 0.4 - (i * 0.06)
            });
            
            // Initialize wave points
            const wave = waves[i];
            const segmentSize = canvas.width / wave.segments;
            
            for (let j = 0; j <= wave.segments; j++) {
                wave.points.push({
                    x: j * segmentSize,
                    y: 0,
                    originalX: j * segmentSize
                });
            }
        }
    }
    
    function createGradient(color1, color2) {
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(0.5, color2);
        gradient.addColorStop(1, color1);
        return gradient;
    }
    
    function drawWave(wave, time) {
        ctx.globalAlpha = wave.opacity;
        
        // Update wave points
        for (let i = 0; i < wave.points.length; i++) {
            const point = wave.points[i];
            const distanceFromMouse = Math.min(Math.abs(point.x - mouseX) / 100, 1);
            const mouseInfluence = (1 - distanceFromMouse) * 15 * (mouseX ? 1 : 0);
            
            // Calculate y position with sine wave
            point.y = Math.sin(
                (point.originalX / canvas.width * Math.PI * 2) + 
                time * wave.speed + 
                wave.phase
            ) * (wave.amplitude + mouseInfluence);
            
            // Add slight x movement for more organic feel
            point.x = point.originalX + Math.sin(time * 0.3 + i * 0.2) * 5;
        }
        
        // Draw wave path
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2 + wave.points[0].y + (wave.offset * canvas.height / 3));
        
        // Draw curved path through points
        for (let i = 0; i < wave.points.length - 1; i++) {
            const current = wave.points[i];
            const next = wave.points[i + 1];
            
            const xc = (current.x + next.x) / 2;
            const yc = (canvas.height / 2 + current.y + (wave.offset * canvas.height / 3) + 
                      canvas.height / 2 + next.y + (wave.offset * canvas.height / 3)) / 2;
            
            ctx.quadraticCurveTo(
                current.x, canvas.height / 2 + current.y + (wave.offset * canvas.height / 3),
                xc, yc
            );
        }
        
        // Complete the path to the bottom of the canvas for a filled wave
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        
        // Apply metallic effect with gradient and shadow
        if (wave.metallic) {
            ctx.shadowColor = wave.color instanceof CanvasGradient ? colors.gold : wave.color;
            ctx.shadowBlur = 10;
        }
        
        ctx.fillStyle = wave.color;
        ctx.fill();
        
        // Reset shadow for next draw
        ctx.shadowBlur = 0;
    }
    
    function animate(currentTime) {
        if (!lastTime) lastTime = currentTime;
        const elapsed = currentTime - lastTime;
        lastTime = currentTime;
        
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw each wave
        const time = currentTime * animationSpeed * 0.001;
        for (let i = 0; i < waves.length; i++) {
            drawWave(waves[i], time);
        }
        
        requestAnimationFrame(animate);
    }
    
    // Handle mouse movement for interactive waves
    canvas.addEventListener('mousemove', function(e) {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
    });
    
    // Handle mouse leave
    canvas.addEventListener('mouseleave', function() {
        mouseX = 0;
    });
    
    // Handle window resize
    window.addEventListener('resize', resize);
    
    // Initialize
    resize();
    requestAnimationFrame(animate);
});
