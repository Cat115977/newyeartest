// 1. Генерация лампочек гирлянды
const garland = document.getElementById('garland');
const bulbCount = Math.floor(window.innerWidth / 45);
for (let i = 0; i < bulbCount; i++) {
    const bulb = document.createElement('div');
    bulb.className = 'bulb';
    garland.appendChild(bulb);
}

// 2. База поздравлений
const wishes = [
    "Пусть наступающий 2027 год принесёт в ваш дом свет рождественской звезды, тепло уютных вечеров и радость новых открытий. Желаю крепкого здоровья, вдохновения, исполнения самых заветных желаний и рядом тех, с кем хочется делиться счастьем!",
    "С Новым годом и светлым Рождеством! Пусть каждый день нового года будет наполнен добрыми вестями, искренними улыбками, гармонией в семье и большими победами во всех начинаниях!",
    "Пусть под бой курантов уйдут все тревоги, а рождественское чудо наполнит сердце верой в лучшее. Желаю благополучия, мира, ярких путешествий и неиссякаемой энергии в 2027 году!",
    "Желаю, чтобы в новом году сбывалось даже то, о чём вы боялись мечтать! Пусть в доме всегда пахнет хвоей, мандаринами и счастьем, а удача станет вашим верным спутником."
];
let currentWishIndex = 0;

function nextWish() {
    const textEl = document.getElementById('wishText');
    textEl.style.opacity = 0;
    setTimeout(() => {
        currentWishIndex = (currentWishIndex + 1) % wishes.length;
        textEl.textContent = wishes[currentWishIndex];
        textEl.style.opacity = 1;
    }, 250);
}

// 3. Персонализация по имени и через URL (?to=Имя)
function togglePersonalize() {
    document.getElementById('personalizeBox').classList.toggle('active');
}

function applyName() {
    const val = document.getElementById('nameInput').value.trim();
    if (val) {
        document.getElementById('recipientDisplay').textContent = val;
        const url = new URL(window.location);
        url.searchParams.set('to', val);
        window.history.replaceState({}, '', url);
    }
}

function copyShareLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    });
}

// Привязка событий к кнопкам
document.getElementById('nextWishBtn').addEventListener('click', nextWish);
document.getElementById('toggleNameBtn').addEventListener('click', togglePersonalize);
document.getElementById('applyNameBtn').addEventListener('click', applyName);
document.getElementById('copyLinkBtn').addEventListener('click', copyShareLink);

window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    if (toParam) {
        document.getElementById('recipientDisplay').textContent = toParam;
        document.getElementById('nameInput').value = toParam;
    }

    // Запуск приветственного каскада салютов при открытии страницы
    launchWelcomeSalvo();
});

// 4. Анимация снегопада и салютов на Canvas
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');
let width, height;
const flakes = [];
const particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Инициализация снежинок
for (let i = 0; i < 120; i++) {
    flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3.5 + 1,
        speedY: Math.random() * 1.2 + 0.4,
        speedX: Math.random() * 0.6 - 0.3,
        opacity: Math.random() * 0.6 + 0.3
    });
}

// Палитра цветов салюта
const fireworkColors = ['#ffd700', '#ff4d4d', '#4dff88', '#4da6ff', '#ff66ff', '#ffffff', '#ffa500'];

// Создание вспышки салюта
function createFirework(x, y) {
    const particleCount = 65;
    const baseColor = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const secondColor = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];

    for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.2;
        const speed = Math.random() * 5.5 + 1.5;
        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: Math.random() * 0.015 + 0.012,
            color: i % 2 === 0 ? baseColor : secondColor,
            size: Math.random() * 2.5 + 1.5
        });
    }
}

// Автоматический залп из 5 фейерверков при загрузке
function launchWelcomeSalvo() {
    const salvoPoints = [
        { x: width * 0.2, y: height * 0.25, delay: 300 },
        { x: width * 0.8, y: height * 0.22, delay: 650 },
        { x: width * 0.5, y: height * 0.18, delay: 1000 },
        { x: width * 0.3, y: height * 0.38, delay: 1400 },
        { x: width * 0.7, y: height * 0.35, delay: 1750 }
    ];

    salvoPoints.forEach((point) => {
        setTimeout(() => {
            createFirework(point.x, point.y);
        }, point.delay);
    });
}

// Запуск салюта по клику на экран
window.addEventListener('click', (e) => {
    if (e.target.closest('button') || e.target.closest('input')) {
        return;
    }
    createFirework(e.clientX, e.clientY);
});

// Главный цикл отрисовки
function animate() {
    ctx.clearRect(0, 0, width, height);

    // Отрисовка снега
    for (let f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();

        f.y += f.speedY;
        f.x += f.speedX;

        if (f.y > height) {
            f.y = -5;
            f.x = Math.random() * width;
        }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;
    }

    // Отрисовка и физика искр салюта
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.vy += 0.06;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.restore();
    }

    requestAnimationFrame(animate);
}

animate();
