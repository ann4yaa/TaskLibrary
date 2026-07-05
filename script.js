// script.js - Versi dengan deteksi halaman tambah/edit
(function () {
    class CatPawAnimation {
        constructor(config = {}) {
            this.activePaws = 0;
            this.soundEnabled = false;
            this.audioContext = null;
            this.rainInterval = null;
            this.isRaining = false;

            this.config = {
                emojis: ['🐾', '🐱', '🐈', '💕', '✨', '🌸', '🐾', '⭐', '🐈⬛', '😺'],
                duration: 1200,
                maxPaws: 10,
                minSize: 18,
                maxSize: 50,
                rainSpeed: 150,
                rainMaxPaws: 50,
                ...config
            };

            this.init();
        }

        // Deteksi halaman tambah.php atau edit.php
        isFormPage() {
            const path = window.location.pathname;
            return path.includes('tambah.php') || path.includes('edit.php');
        }

        init() {
            this.createStyles();
            this.attachEventListeners();
            this.addRainControl();
            this.adjustButtonPosition(); // tambah ini
        }

        // Atur posisi tombol berdasarkan halaman
        adjustButtonPosition() {
            const rainBtn = document.getElementById('cat-paw-rain-toggle');
            const soundBtn = document.getElementById('cat-paw-sound-toggle');

            if (this.isFormPage()) {
                // Halaman tambah/edit: tombol di pojok kanan ATAS
                if (rainBtn) {
                    rainBtn.style.top = '20px';
                    rainBtn.style.bottom = 'auto';
                    rainBtn.style.right = '80px';
                }
                if (soundBtn) {
                    soundBtn.style.top = '20px';
                    soundBtn.style.bottom = 'auto';
                    soundBtn.style.right = '20px';
                }
            } else {
                // Halaman lain: tombol di pojok kanan BAWAH
                if (rainBtn) {
                    rainBtn.style.top = 'auto';
                    rainBtn.style.bottom = '20px';
                    rainBtn.style.right = '80px';
                }
                if (soundBtn) {
                    soundBtn.style.top = 'auto';
                    soundBtn.style.bottom = '20px';
                    soundBtn.style.right = '20px';
                }
            }
        }

        createStyles() {
            const styleId = 'cat-paw-styles';
            if (document.getElementById(styleId)) return;

            const styles = `
                <style id="${styleId}">
                    .cat-paw-emoji {
                        position: fixed;
                        pointer-events: none;
                        z-index: 99999;
                        font-size: 30px;
                        animation: pawFloat ${this.config.duration}ms ease-out forwards;
                        filter: drop-shadow(0 4px 8px rgba(255, 105, 180, 0.3));
                    }
                    
                    @keyframes pawFloat {
                        0% {
                            opacity: 1;
                            transform: translateY(0) scale(0.3) rotate(0deg);
                        }
                        30% {
                            transform: translateY(-30px) scale(1.1) rotate(-10deg);
                        }
                        60% {
                            transform: translateY(-60px) scale(1) rotate(10deg);
                        }
                        100% {
                            opacity: 0;
                            transform: translateY(-100px) scale(0.8) rotate(-5deg);
                        }
                    }
                    
                    /* ========== HUJAN BINTANG DARI ATAS KE BAWAH ========== */
                    .star-rain {
                        position: fixed;
                        pointer-events: none;
                        z-index: 99990;
                        top: 0;
                        will-change: transform;
                    }
                    
                    .star-rain.large {
                        width: 8px;
                        height: 8px;
                        background: radial-gradient(circle, #FFD700, #FFA500);
                        box-shadow: 0 0 10px #FFD700, 0 0 15px #FFA500;
                        border-radius: 50%;
                        animation: starFallLarge linear forwards;
                    }
                    
                    .star-rain.small {
                        width: 4px;
                        height: 4px;
                        background: #FFE44D;
                        box-shadow: 0 0 6px #FFD700;
                        border-radius: 50%;
                        animation: starFallSmall linear forwards;
                    }
                    
                    .star-rain.diamond {
                        width: 10px;
                        height: 10px;
                        background: linear-gradient(135deg, #FFD700, #FFA500);
                        transform: rotate(45deg);
                        box-shadow: 0 0 8px #FFD700;
                        animation: starFallDiamond linear forwards;
                    }
                    
                    .star-rain.star-shape {
                        width: 0;
                        height: 0;
                        background: transparent;
                        border-left: 8px solid transparent;
                        border-right: 8px solid transparent;
                        border-bottom: 16px solid #FFD700;
                        filter: drop-shadow(0 0 6px #FFA500);
                        animation: starFallShape linear forwards;
                    }
                    
                    .star-rain.star-shape:before {
                        content: '';
                        position: absolute;
                        left: -8px;
                        top: 6px;
                        width: 0;
                        height: 0;
                        border-left: 8px solid transparent;
                        border-right: 8px solid transparent;
                        border-top: 16px solid #FFD700;
                    }
                    
                    .star-rain.sparkle {
                        width: 3px;
                        height: 3px;
                        background: #FFF176;
                        border-radius: 50%;
                        box-shadow: 0 0 5px #FFEB3B;
                        animation: starFallSparkle linear forwards, sparkleBlink 0.3s ease-in-out infinite alternate;
                    }
                    
                    @keyframes starFallLarge {
                        0% {
                            transform: translateY(0px) translateX(0) rotate(0deg);
                            opacity: 1;
                        }
                        100% {
                            transform: translateY(100vh) translateX(calc(20px * var(--dir, 1))) rotate(360deg);
                            opacity: 0;
                        }
                    }
                    
                    @keyframes starFallSmall {
                        0% {
                            transform: translateY(0px) translateX(0) rotate(0deg);
                            opacity: 0.9;
                        }
                        100% {
                            transform: translateY(100vh) translateX(calc(30px * var(--dir, 1))) rotate(540deg);
                            opacity: 0;
                        }
                    }
                    
                    @keyframes starFallDiamond {
                        0% {
                            transform: translateY(0px) translateX(0) rotate(45deg);
                            opacity: 1;
                        }
                        100% {
                            transform: translateY(100vh) translateX(calc(25px * var(--dir, 1))) rotate(405deg);
                            opacity: 0;
                        }
                    }
                    
                    @keyframes starFallShape {
                        0% {
                            transform: translateY(0px) translateX(0) rotate(0deg);
                            opacity: 1;
                        }
                        100% {
                            transform: translateY(100vh) translateX(calc(15px * var(--dir, 1))) rotate(720deg);
                            opacity: 0;
                        }
                    }
                    
                    @keyframes starFallSparkle {
                        0% {
                            transform: translateY(0px) translateX(0);
                            opacity: 1;
                        }
                        100% {
                            transform: translateY(100vh) translateX(calc(40px * var(--dir, 1)));
                            opacity: 0;
                        }
                    }
                    
                    @keyframes sparkleBlink {
                        0% {
                            opacity: 0.4;
                            transform: scale(0.5);
                        }
                        100% {
                            opacity: 1;
                            transform: scale(1.5);
                        }
                    }
                    
                    .glow-particle {
                        position: fixed;
                        pointer-events: none;
                        z-index: 99989;
                        width: 2px;
                        height: 2px;
                        background: #FFD700;
                        border-radius: 50%;
                        opacity: 0;
                        animation: particleFloat 0.8s ease-out forwards;
                    }
                    
                    @keyframes particleFloat {
                        0% {
                            opacity: 0;
                            transform: scale(0);
                        }
                        50% {
                            opacity: 0.7;
                            transform: scale(1.5);
                        }
                        100% {
                            opacity: 0;
                            transform: scale(0) translateY(-30px);
                        }
                    }
                    
                    .click-ripple {
                        position: fixed;
                        pointer-events: none;
                        z-index: 99998;
                        border-radius: 50%;
                        background: radial-gradient(circle, rgba(255,182,193,0.6) 0%, rgba(255,105,180,0) 70%);
                        animation: rippleExpand 0.6s ease-out forwards;
                    }
                    
                    @keyframes rippleExpand {
                        0% {
                            width: 0;
                            height: 0;
                            opacity: 0.6;
                        }
                        100% {
                            width: 100px;
                            height: 100px;
                            opacity: 0;
                        }
                    }
                    
                    .sound-wave {
                        position: fixed;
                        pointer-events: none;
                        z-index: 99997;
                        border-radius: 50%;
                        animation: soundWave 0.4s ease-out forwards;
                    }
                    
                    @keyframes soundWave {
                        0% {
                            width: 10px;
                            height: 10px;
                            border: 2px solid #FFB6C1;
                            opacity: 0.8;
                        }
                        100% {
                            width: 60px;
                            height: 60px;
                            border: 1px solid #FF69B4;
                            opacity: 0;
                        }
                    }
                    
                    .paw-toast {
                        position: fixed;
                        bottom: 20px;
                        left: 20px;
                        background: linear-gradient(135deg, #FFB6C1, #FF69B4);
                        color: white;
                        padding: 10px 20px;
                        border-radius: 50px;
                        font-size: 14px;
                        font-weight: 500;
                        z-index: 100000;
                        animation: toastSlide 0.3s ease-out, toastFade 0.3s ease-out 2.7s forwards;
                        pointer-events: none;
                        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                    }
                    
                    @keyframes toastSlide {
                        from {
                            transform: translateX(-100%);
                            opacity: 0;
                        }
                        to {
                            transform: translateX(0);
                            opacity: 1;
                        }
                    }
                    
                    @keyframes toastFade {
                        to {
                            opacity: 0;
                            visibility: hidden;
                        }
                    }
                    
                    /* Tombol kontrol - default di pojok kanan BAWAH */
                    #cat-paw-sound-toggle, #cat-paw-rain-toggle {
                        position: fixed;
                        bottom: 20px;
                        width: 50px;
                        height: 50px;
                        border-radius: 50%;
                        background: linear-gradient(135deg, #FFB6C1, #FF69B4);
                        color: white;
                        border: none;
                        cursor: pointer;
                        font-size: 24px;
                        z-index: 100000;
                        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                        transition: transform 0.2s, background 0.2s;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    
                    #cat-paw-sound-toggle {
                        right: 20px;
                    }
                    
                    #cat-paw-rain-toggle {
                        right: 80px;
                    }
                    
                    #cat-paw-sound-toggle:hover, #cat-paw-rain-toggle:hover {
                        transform: scale(1.1);
                    }
                    
                    /* Efek cahaya di atas */
                    .sky-glow {
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 100%;
                        height: 150px;
                        pointer-events: none;
                        z-index: 99989;
                        background: linear-gradient(to bottom, rgba(255,215,0,0.15), transparent);
                    }
                </style>
            `;

            document.head.insertAdjacentHTML('beforeend', styles);
        }

        attachEventListeners() {
            document.addEventListener('click', (e) => {
                this.createPaw(e.clientX, e.clientY);
                this.createRipple(e.clientX, e.clientY);
            });

            const interactiveElements = document.querySelectorAll('button, a, .btn, .btn-action');
            interactiveElements.forEach((el) => {
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const rect = el.getBoundingClientRect();
                    this.createPaw(rect.left + rect.width / 2, rect.top + rect.height / 2);
                    this.createRipple(rect.left + rect.width / 2, rect.top + rect.height / 2);
                });
            });

            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.addEventListener('mouseenter', () => {
                    this.createFloatingPaws();
                });
            }

            this.addSoundToggle();
        }

        addRainControl() {
            const existingBtn = document.getElementById('cat-paw-rain-toggle');
            if (existingBtn) return;

            const rainBtn = document.createElement('button');
            rainBtn.id = 'cat-paw-rain-toggle';
            rainBtn.innerHTML = '⭐✨';
            rainBtn.title = 'Hujan Bintang dari Atas';
            rainBtn.style.fontSize = '20px';

            rainBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleRain();
            });

            document.body.appendChild(rainBtn);
            this.addSkyGlow();

            // Set posisi setelah tombol dibuat
            this.adjustButtonPosition();
        }

        addSkyGlow() {
            if (document.querySelector('.sky-glow')) return;
            const glow = document.createElement('div');
            glow.className = 'sky-glow';
            document.body.appendChild(glow);
        }

        toggleRain() {
            const rainBtn = document.getElementById('cat-paw-rain-toggle');

            if (this.isRaining) {
                this.stopRain();
                rainBtn.innerHTML = '⭐✨';
                rainBtn.style.background = 'linear-gradient(135deg, #FFB6C1, #FF69B4)';
                this.showToast('Hujan bintang berhenti ☀️');

                const skyGlow = document.querySelector('.sky-glow');
                if (skyGlow) skyGlow.style.opacity = '0';
            } else {
                this.startRain();
                rainBtn.innerHTML = '🌙⭐';
                rainBtn.style.background = 'linear-gradient(135deg, #FF69B4, #FF1493)';
                this.showToast('Hujan bintang mulai! ✨⭐');

                const skyGlow = document.querySelector('.sky-glow');
                if (skyGlow) skyGlow.style.opacity = '1';
            }
        }

        startRain() {
            if (this.isRaining) return;
            this.isRaining = true;

            this.rainInterval = setInterval(() => {
                this.createStarFromTop();
            }, this.config.rainSpeed);

            this.burstInterval = setInterval(() => {
                if (this.isRaining) {
                    this.createStarBurst();
                }
            }, 2000);

            this.particleInterval = setInterval(() => {
                if (this.isRaining) {
                    this.createGlowParticle();
                }
            }, 200);
        }

        stopRain() {
            if (!this.isRaining) return;
            this.isRaining = false;

            if (this.rainInterval) {
                clearInterval(this.rainInterval);
                this.rainInterval = null;
            }

            if (this.burstInterval) {
                clearInterval(this.burstInterval);
                this.burstInterval = null;
            }

            if (this.particleInterval) {
                clearInterval(this.particleInterval);
                this.particleInterval = null;
            }

            const stars = document.querySelectorAll('.star-rain');
            stars.forEach(star => star.remove());

            const particles = document.querySelectorAll('.glow-particle');
            particles.forEach(p => p.remove());
        }

        createStarFromTop() {
            if (!this.isRaining) return;

            const types = ['large', 'small', 'diamond', 'sparkle'];
            const randomType = types[Math.floor(Math.random() * types.length)];

            const star = document.createElement('div');
            star.className = `star-rain ${randomType}`;

            const randomX = Math.random() * window.innerWidth;
            const duration = 1.2 + Math.random() * 3;
            const direction = Math.random() > 0.5 ? 1 : -1;
            const delay = Math.random() * 0.3;

            star.style.left = randomX + 'px';
            star.style.top = '0px';
            star.style.animationDuration = duration + 's';
            star.style.animationDelay = delay + 's';
            star.style.setProperty('--dir', direction);

            if (Math.random() > 0.8) {
                star.classList.add('star-shape');
            }

            document.body.appendChild(star);

            setTimeout(() => {
                if (star && star.remove) star.remove();
            }, (duration + delay) * 1000);
        }

        createStarBurst() {
            const burstCount = 6 + Math.floor(Math.random() * 5);
            for (let i = 0; i < burstCount; i++) {
                setTimeout(() => {
                    if (this.isRaining) this.createStarFromTop();
                }, i * 30);
            }
        }

        createGlowParticle() {
            if (!this.isRaining) return;

            const particle = document.createElement('div');
            particle.className = 'glow-particle';

            const randomX = Math.random() * window.innerWidth;
            const randomY = Math.random() * 100;

            particle.style.left = randomX + 'px';
            particle.style.top = randomY + 'px';

            document.body.appendChild(particle);

            setTimeout(() => {
                if (particle && particle.remove) particle.remove();
            }, 800);
        }

        createPaw(x, y) {
            if (this.activePaws >= this.config.maxPaws) return;

            this.activePaws++;

            const paw = document.createElement('div');
            const randomEmoji = this.config.emojis[Math.floor(Math.random() * this.config.emojis.length)];
            const size = Math.random() * (this.config.maxSize - this.config.minSize) + this.config.minSize;
            const rotation = Math.random() * 60 - 30;
            const delay = Math.random() * 100;

            paw.className = 'cat-paw-emoji';
            paw.textContent = randomEmoji;
            paw.style.left = (x - size / 2) + 'px';
            paw.style.top = (y - size / 2) + 'px';
            paw.style.fontSize = size + 'px';
            paw.style.transform = 'rotate(' + rotation + 'deg)';
            paw.style.animationDelay = delay + 'ms';

            document.body.appendChild(paw);

            if (this.soundEnabled) {
                this.playMeowSound(x, y);
            }

            setTimeout(() => {
                paw.remove();
                this.activePaws--;
            }, this.config.duration + delay);
        }

        createRipple(x, y) {
            const ripple = document.createElement('div');
            ripple.className = 'click-ripple';
            ripple.style.left = (x - 25) + 'px';
            ripple.style.top = (y - 25) + 'px';
            document.body.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }

        createFloatingPaws() {
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const randomX = Math.random() * window.innerWidth;
                    const randomY = Math.random() * 100;
                    this.createPaw(randomX, randomY);
                }, i * 150);
            }
        }

        async playMeowSound(x, y) {
            try {
                if (!this.audioContext) {
                    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
                    await this.audioContext.resume();
                }

                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);

                oscillator.frequency.value = 800 + Math.random() * 200;
                gainNode.gain.value = 0.15;
                oscillator.type = 'sine';

                oscillator.start();
                gainNode.gain.exponentialRampToValueAtTime(0.00001, this.audioContext.currentTime + 0.3);
                oscillator.stop(this.audioContext.currentTime + 0.3);

                const soundWave = document.createElement('div');
                soundWave.className = 'sound-wave';
                soundWave.style.left = (x - 20) + 'px';
                soundWave.style.top = (y - 20) + 'px';
                document.body.appendChild(soundWave);
                setTimeout(() => soundWave.remove(), 400);

            } catch (error) {
                console.log('Audio tidak dapat diputar:', error);
            }
        }

        addSoundToggle() {
            const existingBtn = document.getElementById('cat-paw-sound-toggle');
            if (existingBtn) return;

            const toggleBtn = document.createElement('button');
            toggleBtn.id = 'cat-paw-sound-toggle';
            toggleBtn.innerHTML = '🔊🐱';
            toggleBtn.title = 'Hidupkan/Matikan Suara';

            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.soundEnabled = !this.soundEnabled;
                toggleBtn.innerHTML = this.soundEnabled ? '🔊😺' : '🔇🐱';
                toggleBtn.style.background = this.soundEnabled
                    ? 'linear-gradient(135deg, #FF69B4, #FF1493)'
                    : 'linear-gradient(135deg, #FFB6C1, #FF69B4)';

                this.showToast(this.soundEnabled ? 'Suara meow ON! 🎵🐾' : 'Suara meow OFF 🔇');

                if (this.soundEnabled && this.audioContext && this.audioContext.state === 'suspended') {
                    this.audioContext.resume();
                }
            });

            document.body.appendChild(toggleBtn);

            // Set posisi setelah tombol dibuat
            this.adjustButtonPosition();
        }

        showToast(message) {
            const toast = document.createElement('div');
            toast.className = 'paw-toast';
            toast.textContent = message;
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 3000);
        }

        triggerPawExplosion(x, y, count = 5) {
            for (let i = 0; i < count; i++) {
                setTimeout(() => {
                    const offsetX = (Math.random() - 0.5) * 100;
                    const offsetY = (Math.random() - 0.5) * 100;
                    this.createPaw(x + offsetX, y + offsetY);
                }, i * 50);
            }
        }

        startRainManually() {
            if (!this.isRaining) this.toggleRain();
        }

        stopRainManually() {
            if (this.isRaining) this.toggleRain();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            window.catPawAnimation = new CatPawAnimation();
        });
    } else {
        window.catPawAnimation = new CatPawAnimation();
    }
})();