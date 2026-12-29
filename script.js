
"use strict";

/* =====================================
   ELEMENT REFERENCES
===================================== */

const welcome = document.getElementById("welcome");
const mainContent = document.getElementById("mainContent");

const openButton = document.getElementById("openButton");
const backButton = document.getElementById("backButton");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const typingText = document.getElementById("typingText");

const cakeButton = document.getElementById("cakeButton");
const cakeEmoji = document.getElementById("cakeEmoji");
const cakeHint = document.getElementById("cakeHint");
const wishText = document.getElementById("wishText");

const letterButton = document.getElementById("letterButton");
const letterButtonText = document.getElementById("letterButtonText");
const letterContent = document.getElementById("letterContent");

const photoModal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =====================================
   BACKGROUND PARTICLES
===================================== */

function createParticles() {

    const container = document.getElementById("particles");

    const total = reduceMotion ? 15 : 60;

    for (let i = 0; i < total; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";

        const size = Math.random() * 3 + 1;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";

        particle.style.animationDelay =
            Math.random() * -5 + "s";

        container.appendChild(particle);
    }
}


/* =====================================
   FALLING FLOWER PETALS
===================================== */

function createPetals() {

    if (reduceMotion) return;

    const container = document.getElementById("petals");

    for (let i = 0; i < 22; i++) {

        const petal = document.createElement("div");

        petal.className = "petal";

        petal.style.left = Math.random() * 100 + "%";

        petal.style.animationDuration =
            Math.random() * 7 + 7 + "s";

        petal.style.animationDelay =
            Math.random() * -14 + "s";

        container.appendChild(petal);
    }
}


/* =====================================
   CREATE FLOWER
===================================== */

function createFlower(position, size) {

    const flower = document.createElement("div");

    flower.className = "flower";

    flower.style.left = position + "%";

    flower.style.transform = `scale(${size})`;

    flower.style.animationDelay =
        Math.random() * -5 + "s";

    flower.innerHTML = `
        <div class="stem"></div>

        <div class="leaf leaf-left"></div>

        <div class="leaf leaf-right"></div>

        <div class="flower-head"></div>
    `;

    const flowerHead = flower.querySelector(".flower-head");

    for (let i = 0; i < 8; i++) {

        const petal = document.createElement("div");

        petal.className = "flower-petal";

        petal.style.transform =
            `rotate(${i * 45}deg)`;

        flowerHead.appendChild(petal);
    }

    const center = document.createElement("div");

    center.className = "flower-center";

    flowerHead.appendChild(center);

    document.getElementById("garden").appendChild(flower);
}


/* =====================================
   CREATE GARDEN
===================================== */

function createGarden() {

    const totalFlowers = window.innerWidth < 600 ? 8 : 14;

    for (let i = 0; i < totalFlowers; i++) {

        const position =
            (i / (totalFlowers - 1)) * 100 - 5;

        const size = Math.random() * 0.5 + 0.5;

        createFlower(position, size);
    }
}


/* =====================================
   TYPING MESSAGE
===================================== */

const birthdayMessage = `Happy Birthday, Desi Dikrianti! 💙

31 Desember adalah hari yang spesial,
karena seseorang yang istimewa dilahirkan ke dunia.

Semoga setiap langkahmu selalu dipenuhi kebahagiaan,
kesehatan, dan hal-hal baik.

Semoga semua impian yang kamu simpan
perlahan menjadi kenyataan.

Terima kasih sudah menjadi seseorang
yang begitu berarti.

Tetap tersenyum, tetap bersinar,
dan jangan pernah berhenti menjadi dirimu sendiri.

With love, 💙`;

let typingIndex = 0;
let typingTimer = null;

function typeMessage() {

    if (typingIndex >= birthdayMessage.length) {
        return;
    }

    typingText.textContent +=
        birthdayMessage.charAt(typingIndex);

    typingIndex++;

    typingTimer = setTimeout(typeMessage, 40);
}

function startTyping() {

    clearTimeout(typingTimer);

    typingIndex = 0;

    typingText.textContent = "";

    if (reduceMotion) {

        typingText.textContent = birthdayMessage;

        return;
    }

    typeMessage();
}


/* =====================================
   MUSIC CONTROL
===================================== */

async function playMusic() {

    backgroundMusic.volume = 0.45;

    try {

        await backgroundMusic.play();

        updateMusicButton();

    } catch (error) {

        console.warn(
            "Musik tidak dapat diputar:",
            error
        );

    }
}

function updateMusicButton() {

    const isPlaying = !backgroundMusic.paused;

    musicButton.setAttribute("aria-pressed", String(isPlaying));

    musicButton.classList.toggle(
        "playing",
        isPlaying
    );

    musicButton.textContent =
        isPlaying ? "♫" : "▶";

    musicButton.setAttribute(
        "aria-label",
        isPlaying ? "Jeda musik" : "Putar musik"
    );
}

function toggleMusic() {

    if (backgroundMusic.paused) {

        playMusic();

    } else {

        backgroundMusic.pause();

        updateMusicButton();
    }
}

musicButton.addEventListener(
    "click",
    toggleMusic
);

backgroundMusic.addEventListener(
    "play",
    updateMusicButton
);

backgroundMusic.addEventListener(
    "pause",
    updateMusicButton
);

backgroundMusic.addEventListener(
    "ended",
    updateMusicButton
);


/* =====================================
   SCROLL REVEAL
===================================== */

let revealObserver = null;

function initializeReveal() {

    const revealElements =
        document.querySelectorAll(".reveal");

    if (reduceMotion) {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

        return;
    }

    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

        return;
    }

    if (!revealObserver) {

        revealObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        revealObserver.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );
    }

    revealElements.forEach(element => {

        if (!element.classList.contains("active")) {

            revealObserver.observe(element);
        }

    });
}


/* =====================================
   OPEN SURPRISE
===================================== */

function openSurprise() {

    welcome.hidden = true;

    mainContent.hidden = false;
    mainContent.focus({preventScroll:true});

    musicButton.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "auto"
    });

    startTyping();

    initializeReveal();

    if (backgroundMusic.querySelector("source").src) playMusic();
}

openButton.addEventListener(
    "click",
    openSurprise
);


/* =====================================
   BLUE CONFETTI
===================================== */

function createBlueConfetti() {

    const colors = [
        "#8ec5ff",
        "#b8dcff",
        "#ffffff",
        "#4c91dc",
        "#d7eaff",
        "#f1d8e8"
    ];

    const total = reduceMotion ? 20 : 80;

    for (let i = 0; i < total; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.width =
            Math.random() * 8 + 5 + "px";

        confetti.style.height =
            Math.random() * 12 + 6 + "px";

        confetti.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "2px";

        const duration = Math.random() * 2 + 2;

        confetti.style.animationDuration =
            reduceMotion ? "0.01ms" : duration + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, reduceMotion ? 100 : 4500);
    }
}


/* =====================================
   BLOW BIRTHDAY CANDLES
===================================== */

let candlesBlown = 0;

const candles = document.querySelectorAll(".candle");

function blowCandle() {

    if (candlesBlown >= candles.length) {
        return;
    }

    const candle = candles[candlesBlown];

    const flame = candle.querySelector(".flame");

    flame.classList.add("off");

    candle.classList.add("blown");

    candlesBlown++;

    if (candlesBlown < candles.length) {

        cakeHint.textContent =
            `Bagus! Tinggal ${candles.length - candlesBlown} lilin lagi 💙`;

        return;
    }

    cakeHint.textContent =
        "Yeay! Happy Birthday, Desi! 💙";

    cakeButton.disabled = true;

    cakeEmoji.textContent = "🍰";

    wishText.hidden = false;

    createBlueConfetti();
}

cakeButton.addEventListener(
    "click",
    blowCandle
);


/* =====================================
   PHOTO GALLERY
===================================== */

function openPhoto(card) {

    const image = card.querySelector("img");

    const caption = card.querySelector("figcaption");

    if (!image.complete || image.naturalWidth === 0) {

        alert("Foto belum berhasil dimuat.");

        return;
    }

    modalImage.src = image.src;

    modalImage.alt = image.alt;

    modalCaption.textContent = caption.textContent;

    photoModal.showModal();
}

document.querySelectorAll(".photo-card").forEach(card => {

    card.tabIndex = 0;

    card.setAttribute("role", "button");

    card.setAttribute(
        "aria-label",
        "Buka foto " + card.querySelector("figcaption").textContent
    );

    card.addEventListener("click", function () {

        openPhoto(card);
    });

    card.addEventListener("keydown", function(event) {

        if (
            event.key === "Enter" ||
            event.key === " "
        ) {

            event.preventDefault();

            openPhoto(card);
        }

    });

});


/* =====================================
   CLOSE PHOTO MODAL
===================================== */

document.getElementById("closeModal")
    .addEventListener("click", function() {

        photoModal.close();

    });

photoModal.addEventListener("click", function(event) {

    if (event.target === photoModal) {

        photoModal.close();
    }

});


/* =====================================
   DIGITAL LETTER
===================================== */

function toggleLetter() {

    const isOpening = letterContent.hidden;

    letterContent.hidden = !isOpening;

    letterButton.setAttribute(
        "aria-expanded",
        String(isOpening)
    );

    letterButtonText.textContent =
        isOpening ? "Tutup Surat" : "Buka Surat";

    if (isOpening) {

        setTimeout(() => {

            letterContent.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "center"
            });

        }, 100);
    }
}

letterButton.addEventListener(
    "click",
    toggleLetter
);


/* =====================================
   RESET CANDLES
===================================== */

function resetCandles() {

    candlesBlown = 0;

    candles.forEach(candle => {

        candle.classList.remove("blown");

        const flame = candle.querySelector(".flame");

        flame.classList.remove("off");

    });

    cakeEmoji.textContent = "🎂";

    cakeHint.textContent =
        "Klik untuk meniup lilin 💙";

    cakeButton.disabled = false;

    wishText.hidden = true;
}


/* =====================================
   RESET WEBSITE
===================================== */

function resetSurprise() {

    backgroundMusic.pause();

    backgroundMusic.currentTime = 0;

    updateMusicButton();

    musicButton.hidden = true;

    clearTimeout(typingTimer);

    typingIndex = 0;

    typingText.textContent = "";

    letterContent.hidden = true;

    letterButton.setAttribute(
        "aria-expanded",
        "false"
    );

    letterButtonText.textContent = "Buka Surat";

    resetCandles();

    if (photoModal.open) {
        photoModal.close();
    }

    document.querySelectorAll(".confetti").forEach(
        confetti => confetti.remove()
    );

    mainContent.hidden = true;

    welcome.hidden = false;
    openButton.focus({preventScroll:true});

    window.scrollTo({
        top: 0,
        behavior: "auto"
    });
}

backButton.addEventListener(
    "click",
    resetSurprise
);


/* =====================================
   INITIALIZE WEBSITE
===================================== */

createParticles();

createPetals();

createGarden();

updateMusicButton();

console.log(
    "Romantic Garden Birthday Website - Ready 💙"
);