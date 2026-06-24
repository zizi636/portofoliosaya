// Efek interaktif: Menambahkan background saat Navbar di-scroll ke bawah
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = '#0b1120';
        navbar.style.borderBottom = '1px solid rgba(6, 182, 212, 0.2)';
    } else {
        navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.9)';
        navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
    }
});

// Animasi klik tombol (efek klik log)
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        console.log('Tombol portofolio diklik!');
    });
});

// =======================
// CUSTOM CURSOR
// =======================

const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");

document.addEventListener("mousemove", (e)=>{

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";

});

const hoverItems = document.querySelectorAll(
"a, button, .btn, .skill-card, .nav-links li"
);

hoverItems.forEach(item=>{

    item.addEventListener("mouseenter",()=>{

        cursor.classList.add("active");

    });

    item.addEventListener("mouseleave",()=>{

        cursor.classList.remove("active");

    });

});

// =========================
// ANIMASI SKILL BAR
// =========================

window.addEventListener("load", () => {
    document.querySelector(".html").style.width = "90%";
    document.querySelector(".css").style.width = "80%";
    document.querySelector(".js").style.width = "70%";
});

// =========================
// SCROLL REVEAL
// =========================

const elements = document.querySelectorAll(
    ".section, .hero-content, .skill-card, .hero-text, .hero-image, .navbar"
);

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    elements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("show");
        }
    });
}

// jalan saat scroll
window.addEventListener("scroll", revealOnScroll);

// jalan saat pertama load
revealOnScroll();

// =========================
// PARTICLE BACKGROUND
// =========================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
    constructor(){
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
    }

    update(){
        this.x += this.speedX;
        this.y += this.speedY;

        if(this.x < 0) this.x = canvas.width;
        if(this.x > canvas.width) this.x = 0;
        if(this.y < 0) this.y = canvas.height;
        if(this.y > canvas.height) this.y = 0;
    }

    draw(){
       ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init(){
    for(let i = 0; i < 80; i++){
        particlesArray.push(new Particle());
    }
}

function animate(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for(let i = 0; i < particlesArray.length; i++){
        particlesArray[i].update();
        particlesArray[i].draw();
    }

    requestAnimationFrame(animate);
}

init();
animate();

// resize biar responsif
window.addEventListener("resize", function(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// =========================
// SHOOTING STAR EFFECT
// =========================

function createStar() {
    const star = document.createElement("div");
    star.classList.add("shooting-star");

    // posisi awal random
    star.style.top = Math.random() * window.innerHeight / 2 + "px";
    star.style.left = Math.random() * window.innerWidth + "px";

    document.body.appendChild(star);

    // hapus setelah animasi selesai
    setTimeout(() => {
        star.remove();
    }, 1000);
}

// spawn bintang setiap beberapa detik
setInterval(() => {
    createStar();
}, 1200);

// =========================
// MOUSE STAR TRAIL EFFECT
// =========================

document.addEventListener("mousemove", (e) => {
    const star = document.createElement("div");
    star.classList.add("mouse-star");

    // posisi mengikuti mouse
    star.style.left = e.clientX + "px";
    star.style.top = e.clientY + "px";

    document.body.appendChild(star);

    // hapus setelah animasi selesai
    setTimeout(() => {
        star.remove();
    }, 600);
});

// =========================
// CLICK STAR BURST EFFECT
// =========================

document.addEventListener("click", (e) => {

    const colors = ["#ffffff", "#00f7ff", "#7c3aed", "#22c55e"];

    for (let i = 0; i < 12; i++) {

        const star = document.createElement("div");
        star.classList.add("star-burst");

        // posisi awal di klik
        star.style.left = e.clientX + "px";
        star.style.top = e.clientY + "px";

        // arah acak ledakan
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 80 + 20;

        const x = Math.cos(angle) * distance + "px";
        const y = Math.sin(angle) * distance + "px";

        star.style.setProperty("--x", x);
        star.style.setProperty("--y", y);

        // warna acak
        star.style.background = colors[Math.floor(Math.random() * colors.length)];

        document.body.appendChild(star);

        // hapus setelah animasi
        setTimeout(() => {
            star.remove();
        }, 800);
    }
});