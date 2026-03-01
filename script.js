// ==================== CURSOR SPARKLE TRAIL ====================
function setupCursorTrail() {
    const trail = document.getElementById('cursorTrail');
    let throttle = false;

    document.addEventListener('mousemove', (e) => {
        if (throttle) return;
        throttle = true;
        setTimeout(() => throttle = false, 50);

        const dot = document.createElement('div');
        dot.classList.add('trail-dot');
        dot.style.left = e.clientX + 'px';
        dot.style.top = e.clientY + 'px';
        trail.appendChild(dot);
        setTimeout(() => dot.remove(), 800);
    });
}

// ==================== CLICK RIPPLE ====================
function setupClickRipple() {
    document.addEventListener('click', (e) => {
        const ripple = document.createElement('div');
        ripple.classList.add('ripple');
        ripple.style.left = (e.clientX - 10) + 'px';
        ripple.style.top = (e.clientY - 10) + 'px';
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
}

// ==================== PENGUINS ====================
const penguinNames = ['Pippo', 'Luna', 'Waddle', 'Frosty', 'Pebble', 'Snowy', 'Oreo'];
let fedCount = 0;
const totalPenguins = 7;

function createPenguins() {
    const grid = document.getElementById('penguinGrid');

    penguinNames.forEach((name, index) => {
        const card = document.createElement('div');
        card.classList.add('penguin-card');
        card.setAttribute('data-index', index);
        card.setAttribute('id', `penguin-${index}`);

        card.innerHTML = `
            <div class="penguin-body">
                <div class="penguin-svg">
                    <div class="p-head"></div>
                    <div class="p-eyes">
                        <div class="p-eye" id="eye-l-${index}"></div>
                        <div class="p-eye" id="eye-r-${index}"></div>
                    </div>
                    <div class="p-beak"></div>
                    <div class="p-body">
                        <div class="p-belly"></div>
                    </div>
                    <div class="p-wing-left"></div>
                    <div class="p-wing-right"></div>
                    <div class="p-feet">
                        <div class="p-foot"></div>
                        <div class="p-foot"></div>
                    </div>
                </div>
                <span class="fish-icon" id="fish-${index}">🐟</span>
            </div>
            <span class="penguin-label">${name}</span>
        `;

        card.addEventListener('click', () => feedPenguin(index));
        grid.appendChild(card);
    });
}

function feedPenguin(index) {
    const card = document.getElementById(`penguin-${index}`);
    if (card.classList.contains('fed')) return;

    card.classList.add('fed');
    fedCount++;

    // Show fish animation
    const fish = document.getElementById(`fish-${index}`);
    fish.classList.add('show');
    setTimeout(() => fish.classList.remove('show'), 800);

    // Change eyes to happy
    document.getElementById(`eye-l-${index}`).classList.add('happy');
    document.getElementById(`eye-r-${index}`).classList.add('happy');

    // Heart particle burst
    createParticleBurst(card);

    // Update progress
    updateProgress();

    // Check if all fed
    if (fedCount === totalPenguins) {
        setTimeout(showConfirmation, 600);
    }
}

function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const emojis = ['💕', '💖', '🩷', '⭐', '🐟'];

    for (let i = 0; i < 8; i++) {
        const p = document.createElement('span');
        p.classList.add('particle');
        p.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        const angle = (i / 8) * Math.PI * 2;
        const distance = 40 + Math.random() * 40;
        p.style.left = cx + 'px';
        p.style.top = cy + 'px';
        p.style.position = 'fixed';
        p.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        p.style.setProperty('--ty', Math.sin(angle) * distance + 'px');

        document.body.appendChild(p);
        setTimeout(() => p.remove(), 800);
    }
}

function updateProgress() {
    const fill = document.getElementById('progressFill');
    const text = document.getElementById('progressText');
    const pct = (fedCount / totalPenguins) * 100;
    fill.style.width = pct + '%';
    text.textContent = `${fedCount} / ${totalPenguins} fed`;
}

// ==================== CONFIRMATION CARD ====================
function showConfirmation() {
    const section = document.getElementById('confirmSection');
    section.classList.remove('hidden');
    createConfetti();
}

function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#ff6b9d', '#ffb6c1', '#ff85a1', '#c9a0dc', '#7cff7c', '#ffd700', '#ff9f43'];

    for (let i = 0; i < 40; i++) {
        const piece = document.createElement('div');
        piece.classList.add('confetti-piece');
        piece.style.left = Math.random() * 100 + '%';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        piece.style.animationDelay = Math.random() * 0.8 + 's';
        piece.style.width = (6 + Math.random() * 6) + 'px';
        piece.style.height = (6 + Math.random() * 6) + 'px';
        container.appendChild(piece);
    }
}

// Continue button → reveal message with typing effect
document.getElementById('btnContinue').addEventListener('click', () => {
    document.getElementById('confirmSection').classList.add('hidden');
    revealMessage();
});

// ==================== MESSAGE REVEAL + TYPING ====================
const msg1 = 'Hays Baby sorry na, Hindi ko naman po sinasaya yung katawan ko na matulog ng 9 hours. Sorry na po baby, Hindi na tayo nag bati lagi nalang tayo nag aaway po. Alam ko naman po na mali ko na sumusobra ako sa pag sleep ko pero hindi ko naman po sinasanay yung katawan ko doon.';
const msg2 = 'Hayys Baby sorry na mag usap na po tayo Miss na po kitaaa :<';

function revealMessage() {
    const msgSection = document.getElementById('messageSection');

    msgSection.classList.remove('hidden');

    setTimeout(() => {
        msgSection.scrollIntoView({ behavior: 'smooth' });
    }, 200);

    // Start typing effect
    typeText(msg1, 'typedMessage', () => {
        // After first message typed, show second message
        const msg2El = document.getElementById('typedMessage2');
        msg2El.classList.remove('hidden');
        typeText(msg2, 'typedMessage2', () => {
            // After both messages typed, show the Next button
            document.getElementById('btnNext').classList.remove('hidden');
        });
    });
}

// Next button → reveal letter section
document.getElementById('btnNext').addEventListener('click', () => {
    const letterSection = document.getElementById('letterSection');
    letterSection.classList.remove('hidden');
    setTimeout(() => {
        letterSection.scrollIntoView({ behavior: 'smooth' });
    }, 200);
});

function typeText(text, elementId, callback) {
    const el = document.getElementById(elementId);
    let i = 0;

    // Add cursor
    const cursor = document.createElement('span');
    cursor.classList.add('cursor-blink');
    el.appendChild(cursor);

    const interval = setInterval(() => {
        if (i < text.length) {
            el.insertBefore(document.createTextNode(text[i]), cursor);
            i++;
        } else {
            clearInterval(interval);
            cursor.remove();
            if (callback) callback();
        }
    }, 30);
}

// ==================== NO BUTTON DODGE ====================
function setupNoButton() {
    const btnNo = document.getElementById('btnNo');

    function dodgeButton(e) {
        const rect = btnNo.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;

        const dx = e.clientX - btnCenterX;
        const dy = e.clientY - btnCenterY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
            const angle = Math.atan2(dy, dx);
            const moveDistance = 150;

            const parent = btnNo.closest('.button-container');
            const parentRect = parent.getBoundingClientRect();

            let newX = rect.left - parentRect.left - Math.cos(angle) * moveDistance;
            let newY = rect.top - parentRect.top - Math.sin(angle) * moveDistance;

            const maxX = parentRect.width - rect.width;
            newX = Math.max(-80, Math.min(maxX + 80, newX));
            newY = Math.max(-150, Math.min(250, newY));

            btnNo.style.position = 'absolute';
            btnNo.style.left = newX + 'px';
            btnNo.style.top = newY + 'px';
            btnNo.style.transition = 'all 0.2s ease';

            const messages = [
                "Nope! 😜", "Can't click me! 🏃", "Nice try! 😏",
                "Hehe~ 🤭", "No way! 💨", "Too slow! 🐧",
                "Accept na! 😤", "Pls accept 🥺"
            ];
            btnNo.textContent = messages[Math.floor(Math.random() * messages.length)];
        }
    }

    document.addEventListener('mousemove', dodgeButton);

    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        dodgeButton({ clientX: touch.clientX, clientY: touch.clientY });
    });

    btnNo.addEventListener('click', (e) => {
        e.preventDefault();
        const messages = ["Haha try again! 😜", "Nuh uh! 🙅", "That doesn't work! 😏", "Accept na pls 🥺"];
        btnNo.textContent = messages[Math.floor(Math.random() * messages.length)];
    });
}

// ==================== ACCEPT BUTTON ====================
document.getElementById('btnAccept').addEventListener('click', () => {
    document.getElementById('letterSection').style.display = 'none';
    document.getElementById('messageSection').style.display = 'none';

    const accepted = document.getElementById('acceptedSection');
    accepted.classList.remove('hidden');
    accepted.scrollIntoView({ behavior: 'smooth' });

    startEmojiRain();
});

function startEmojiRain() {
    const container = document.getElementById('emojiRain');
    const emojis = ['❤️', '💕', '💖', '💗', '🥰', '😘', '🩷', '💝', '🐧', '🎉', '✨'];

    let count = 0;
    const interval = setInterval(() => {
        if (count > 50) {
            clearInterval(interval);
            return;
        }

        const emoji = document.createElement('span');
        emoji.classList.add('rain-emoji');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.animationDuration = (2 + Math.random() * 3) + 's';
        emoji.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
        container.appendChild(emoji);

        setTimeout(() => emoji.remove(), 5000);
        count++;
    }, 100);
}

// ==================== INIT ====================
function init() {
    createPenguins();
    setupNoButton();
    setupCursorTrail();
    setupClickRipple();
}

document.addEventListener('DOMContentLoaded', init);
