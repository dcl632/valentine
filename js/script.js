/* --- Configuration --- */
const HEART_COLOR = "#ff0000";

/* --- Setup --- */
const canvas = document.getElementById('heart-canvas');
const ctx = canvas.getContext('2d');
const introDiv = document.getElementById('intro');
const mainDiv = document.getElementById('main');
const music = document.getElementById('bg-music');
const musicControl = document.getElementById('play-music');

let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

/* --- Interaction Logic --- */
let isOpened = false;
let holdTimeout;

// For desktop (mouse)
introDiv.addEventListener('mousedown', startOpening);
introDiv.addEventListener('mouseup', stopOpening);
introDiv.addEventListener('mouseleave', stopOpening);

// For mobile (touch)
introDiv.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent scroll/zoom
    startOpening();
});
introDiv.addEventListener('touchend', stopOpening);

function startOpening() {
    if (isOpened) return;

    // Simple visual feedback
    document.querySelector('.gift-box').style.transform = "scale(1.2)";

    // Hold for 1 second to open
    holdTimeout = setTimeout(() => {
        openGift();
    }, 1000);
}

function stopOpening() {
    if (isOpened) return;
    clearTimeout(holdTimeout);
    document.querySelector('.gift-box').style.transform = "scale(1)";
}

function openGift() {
    isOpened = true;

    // Fade out intro, Fade in main
    introDiv.style.opacity = '0';
    setTimeout(() => {
        introDiv.classList.add('hidden');
        introDiv.style.display = 'none'; // Ensure it's gone

        mainDiv.classList.remove('hidden');
        mainDiv.style.opacity = '1';

        // Start animation and music
        startHeartAnimation();
        tryPlayMusic();
    }, 800);
}

function tryPlayMusic() {
    music.volume = 0.5;
    music.play().catch(e => {
        console.log("Audio play failed (user interaction needed).", e);
    });
}

// Music toggle
musicControl.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        musicControl.innerHTML = '<i class="fas fa-volume-up"></i>';
    } else {
        music.pause();
        musicControl.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
});

/* --- Heart Animation Logic --- */
let particles = [];
const PARTICLE_COUNT = 3000; // More particles for density
const HEART_SCALE = 15;

// Helper: Point on Heart Curve
function getPointOnHeart(t) {
    // x = 16 sin^3(t)
    // y = 13 cos(t) - 5 cos(2t) - 2 cos(3t) - cos(4t)
    // We flip y because canvas y is down.
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x, y };
}

// Helper: Random point inside heart (rejection sampling or just noise on edge)
// To make it look like the show, we mostly want edge + some internal volume.
function generateHeartParticle() {
    let t = Math.random() * Math.PI * 2;
    let pos = getPointOnHeart(t);

    // Add some "volume" by randomizing slightly inwards
    // Or just adding noise. Let's add noise.
    let noise = (Math.random() - 0.5) * 2;
    let len = Math.sqrt(pos.x * pos.x + pos.y * pos.y);
    let dirX = pos.x / len;
    let dirY = pos.y / len;

    // Spread particles:
    // Some are tight on the edge (the "structure")
    // Some are loose floating around.

    let spread = Math.random() * 0.5;

    return {
        ox: pos.x, // Original percentage position
        oy: pos.y,
        x: 0,
        y: 0,
        size: Math.random() < 0.8 ? 1.5 : 2.5, // Variation in size
        c: `rgba(255, ${Math.floor(Math.random() * 50)}, ${Math.floor(Math.random() * 50)}, ${Math.random() * 0.8 + 0.2})`,
        velocity: { x: (Math.random() - 0.5), y: (Math.random() - 0.5) }
    };
}

// Create pool
function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(generateHeartParticle());
    }
}

function startHeartAnimation() {
    initParticles();
    animate();
}

let time = 0;
function animate() {
    // Clear with fade for trails? No, crisp for this style usually.
    // But let's do slight trails.
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.fillRect(0, 0, width, height);

    time += 0.05;

    // Heartbeat function: sharp expansion
    // beat = 1 + variation
    // A classic beat pattern: simple sine is too smooth.
    // Try: pow(sin(t), 63)
    let beat = 1 + 0.15 * Math.pow(Math.sin(time), 3);
    // Actually the logic for "Lighter and Princess" is often a complex function involving multiple sin waves.
    // Let's stick to a snappy elastic beat.

    // Center of screen
    const cx = width / 2;
    const cy = height / 2;

    particles.forEach(p => {
        // Calculate target position based on beat
        // We add noise to make it shimmer
        let shakeX = (Math.random() - 0.5) * 3;
        let shakeY = (Math.random() - 0.5) * 3;

        let targetX = cx + (p.ox * HEART_SCALE * beat) + shakeX;
        let targetY = cy + (p.oy * HEART_SCALE * beat) + shakeY;

        // Easing or direct set? Direct set for strict shape, easing for fluid.
        // Let's do direct set + velocity drift for "outer" particles.

        // Simple rendering
        p.x = targetX;
        p.y = targetY;

        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(animate);
}
