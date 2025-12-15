// --- THEME ---
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    themeToggle.querySelector('i').classList.replace(isLight ? 'fa-moon' : 'fa-sun', isLight ? 'fa-sun' : 'fa-moon');
});

// --- RESTORED BLUE BINARY ---
const canvas = document.getElementById('binary-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
const columns = canvas.width / 16;
const drops = Array(Math.floor(columns)).fill(1);
function drawBinary() {
    const isLight = document.body.classList.contains('light-theme');
    ctx.fillStyle = isLight ? "rgba(240, 240, 242, 0.1)" : "rgba(0, 0, 0, 0.1)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = isLight ? "rgba(0, 150, 255, 0.15)" : "rgba(0, 242, 255, 0.15)";
    ctx.font = "16px monospace";
    drops.forEach((y, i) => {
        ctx.fillText(Math.floor(Math.random()*2), i * 16, y * 16);
        if (y * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
    });
}
setInterval(drawBinary, 50);

// --- TYPEWRITER ---
const words = ["UI Designer", "Software Developer", "IT Student"];
let wordIndex = 0, charIndex = 0, isDeleting = false;
function typeEffect() {
    const target = document.getElementById("typewriter");
    const currentWord = words[wordIndex];
    target.textContent = isDeleting ? currentWord.substring(0, charIndex - 1) : currentWord.substring(0, charIndex + 1);
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
    if (!isDeleting && charIndex === currentWord.length) { isDeleting = true; setTimeout(typeEffect, 1500); }
    else if (isDeleting && charIndex === 0) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; setTimeout(typeEffect, 500); }
    else { setTimeout(typeEffect, isDeleting ? 40 : 80); }
}

// --- DELTA GALLERY DRAG ---
const slider = document.getElementById('carouselViewport'), track = document.getElementById('carouselTrack');
let isDown = false, startX, currentXTranslation = 0;
if(slider) {
    slider.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX; slider.style.cursor = 'grabbing'; track.style.transition = 'none'; });
    slider.addEventListener('mouseleave', () => isDown = false);
    slider.addEventListener('mouseup', () => { isDown = false; slider.style.cursor = 'grab'; track.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)'; });
    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const mouseDelta = e.pageX - startX;
        let targetX = currentXTranslation + (mouseDelta * 2.5);
        const maxScroll = -(track.scrollWidth - slider.offsetWidth);
        if (targetX > 0) targetX = 0; if (targetX < maxScroll) targetX = maxScroll;
        track.style.transform = `translateX(${targetX}px)`;
        currentXTranslation = targetX; startX = e.pageX;
    });
}

// --- JOURNAL AUTO-CAROUSEL (5s) ---
function sideScroll(element, direction) {
    const carousel = element.classList.contains('journal-mini-carousel') ? element : element.parentElement.querySelector('.journal-mini-carousel');
    const images = carousel.querySelectorAll('img');
    let pos = parseInt(carousel.getAttribute('data-pos')) || 0;
    pos = direction === 'right' ? (pos + 1) % images.length : (pos - 1 + images.length) % images.length;
    carousel.style.transform = `translateX(-${pos * 100}%)`;
    carousel.setAttribute('data-pos', pos);
}

function startJournalAuto() {
    document.querySelectorAll('.journal-mini-carousel').forEach(c => {
        let timer = setInterval(() => sideScroll(c, 'right'), 5000);
        c.closest('.card').onmouseenter = () => clearInterval(timer);
        c.closest('.card').onmouseleave = () => timer = setInterval(() => sideScroll(c, 'right'), 5000);
    });
}

// --- MODALS ---
const imgModal = document.getElementById("imageModal"), modalImg = document.getElementById("fullImage"), projModal = document.getElementById("projectInfoModal");
document.querySelectorAll('.journal-img, .cert-img').forEach(img => {
    img.onclick = () => { imgModal.style.display = "block"; modalImg.src = img.src; };
});
document.querySelectorAll('.project-info-card').forEach(card => {
    card.onclick = () => {
        projModal.style.display = "block";
        document.getElementById("projectInfoImg").src = card.querySelector('img').src;
        document.getElementById("projectInfoTitle").innerText = card.dataset.title;
        document.getElementById("projectInfoDesc").innerText = card.dataset.desc;
    };
});
document.querySelector(".close-modal").onclick = () => imgModal.style.display = "none";
document.querySelector(".close-project-window").onclick = () => projModal.style.display = "none";
window.onclick = (e) => { if (e.target == imgModal) imgModal.style.display = "none"; if (e.target == projModal) projModal.style.display = "none"; };

// --- INIT ---
const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('fade-in'); }); }, { threshold: 0.1 });
document.addEventListener("DOMContentLoaded", () => { typeEffect(); startJournalAuto(); document.querySelectorAll('.section').forEach(s => observer.observe(s)); });