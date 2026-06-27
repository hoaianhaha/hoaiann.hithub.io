// =========================

// Typing Effect

// =========================

const text =

[

    "Welcome To My Profile",

    "Hoài An💤",

    "Thanks For Visiting ❤️",

    "Have A Nice Day ✨"

];

let textIndex = 0;

let charIndex = 0;

const typing = document.getElementById("typing");

function typeEffect(){

    if(charIndex < text[textIndex].length){

        typing.innerHTML += text[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,100);

    }else{

        setTimeout(deleteEffect,1800);

    }

}

function deleteEffect(){

    if(charIndex > 0){

        typing.innerHTML =

        text[textIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(deleteEffect,50);

    }else{

        textIndex++;

        if(textIndex >= text.length){

            textIndex = 0;

        }

        setTimeout(typeEffect,400);

    }

}

typeEffect();

// =========================

// Clock

// =========================

function updateClock(){

const now = new Date();

const h = String(now.getHours()).padStart(2,"0");

const m = String(now.getMinutes()).padStart(2,"0");

const s = String(now.getSeconds()).padStart(2,"0");

document.getElementById("clock").innerHTML =

`${h}:${m}:${s}`;

}

setInterval(updateClock,1000);

updateClock();

// =========================

// Music

// =========================

const audio =

document.getElementById("audio");

const musicBtn =

document.getElementById("musicBtn");

let playing = false;

musicBtn.onclick = ()=>{

if(!playing){

audio.play();

musicBtn.innerHTML="⏸ Pause Music";

playing=true;

}else{

audio.pause();

musicBtn.innerHTML="🎵 Play Music";

playing=false;

}

};

// =========================

// Background Slide

// =========================

const bg=document.querySelector(".background");

const images=[

"background/bg1.jpg",

"background/bg2.jpg",

"background/bg3.jpg",

"background/bg4.jpg"

];

let current=0;

setInterval(()=>{

current++;

if(current>=images.length){

current=0;

}

bg.style.backgroundImage=

`url(${images[current]})`;

},5000);
// =========================

// ⭐ STAR RAIN EFFECT

// =========================

const canvas = document.getElementById("stars");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;

canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 180; i++) {

    stars.push({

        x: Math.random() * canvas.width,

        y: Math.random() * canvas.height,

        r: Math.random() * 2 + 1,

        s: Math.random() * 2 + 0.5

    });

}

function drawStars() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";

    stars.forEach(star => {

        ctx.beginPath();

        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);

        ctx.fill();

        star.y += star.s;

        if (star.y > canvas.height) {

            star.y = -5;

            star.x = Math.random() * canvas.width;

        }

    });

    requestAnimationFrame(drawStars);

}

drawStars();

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

});

// =========================

// ✨ PARTICLES

// =========================

setInterval(() => {

    let p = document.createElement("div");

    p.className = "particle";

    p.style.left = Math.random() * 100 + "%";

    p.style.animationDuration = 4 + Math.random() * 5 + "s";

    document.body.appendChild(p);

    setTimeout(() => {

        p.remove();

    }, 9000);

}, 300);

// =========================

// ❤️ CLICK HEART

// =========================

document.addEventListener("click", e => {

    let heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = e.clientX + "px";

    heart.style.top = e.clientY + "px";

    heart.style.fontSize = "22px";

    heart.style.pointerEvents = "none";

    heart.style.animation = "heart 1s linear forwards";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 1000);

});

// =========================

// 💫 MOUSE GLOW

// =========================

const glow = document.createElement("div");

glow.style.position = "fixed";

glow.style.width = "18px";

glow.style.height = "18px";

glow.style.borderRadius = "50%";

glow.style.background = "cyan";

glow.style.boxShadow = "0 0 30px cyan";

glow.style.pointerEvents = "none";

glow.style.zIndex = "999";

document.body.appendChild(glow);

document.addEventListener("mousemove", e => {

    glow.style.left = e.clientX - 9 + "px";

    glow.style.top = e.clientY - 9 + "px";

});

// =========================

// 🚀 LOADING

// =========================

window.onload = () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = "1s";

        document.body.style.opacity = "1";

    }, 200);

};