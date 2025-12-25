// ১. মোমবাতি জ্বালানো ও ফর্ম দেখানো
function igniteExperience() {
    document.getElementById('flame').style.display = 'block';
    document.getElementById('formCard').classList.add('show');
    document.getElementById('igniteBtn').style.display = 'none';
    
    // কাউন্টার বাড়ানো
    let count = document.getElementById('count');
    count.innerText = parseInt(count.innerText) + 1;

    // ব্যাকগ্রাউন্ড গ্লো পরিবর্তন
    document.body.style.background = "radial-gradient(circle at center, #2e1e00 0%, #050505 100%)";
}

// ২. পাপড়ি ঝরার ইফেক্ট (JavaScript Animation)
const canvas = document.getElementById('petalCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const petals = [];
class Petal {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 5 + 2;
        this.speed = Math.random() * 2 + 1;
        this.angle = Math.random() * 360;
    }
    update() {
        this.y += this.speed;
        this.x += Math.sin(this.angle) * 0.5;
        if (this.y > canvas.height) this.y = -10;
        this.angle += 0.01;
    }
    draw() {
        ctx.fillStyle = "#d4af3766"; // সোনালী আভা
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 50; i++) petals.push(new Petal());

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    petals.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
animate();

function igniteExperience() {
    document.getElementById('flame').style.display = 'block';
    document.getElementById('formCard').style.display = 'block'; // ফর্ম দেখাবে
    document.getElementById('igniteBtn').style.display = 'none'; // বাটন লুকাবে
    
    let count = document.getElementById('count');
    count.innerText = parseInt(count.innerText) + 1;
}

// পাপড়ির কোড আগের মতোই থাকবে (নিচে যোগ করে দিন)