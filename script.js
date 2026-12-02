// SELECT ELEMENTS

const screens = document.querySelectorAll(".screen");

const openButton = document.getElementById("openSurprise");

const typedMessage = document.getElementById("typedMessage");

const heartRain = document.getElementById("heartRain");

const heartCounter = document.getElementById("heartCounter");


// MESSAGE ANIMATION

const message = "I hope you never forget how appreciated you are. Your laughs, your little quirks, and the way you make things brighter mean more than you know.";

let typingTimer;


// SCREEN NAVIGATION

function showScreen(id) {

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    const selectedScreen = document.getElementById(id);

    selectedScreen.classList.add("active");

    if (id === "story") {

        typeMessage();

    }

}


// OPEN SURPRISE

openButton.addEventListener("click", () => {

    showScreen("story");

});


// TYPING EFFECT

function typeMessage() {

    clearInterval(typingTimer);

    typedMessage.textContent = "";

    let index = 0;

    typingTimer = setInterval(() => {

        typedMessage.textContent += message[index];

        index++;

        if (index >= message.length) {

            clearInterval(typingTimer);

        }

    }, 35);

}


// NEXT BUTTONS

const nextButtons = document.querySelectorAll(".next-btn");

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        const nextScreen = button.dataset.next;

        showScreen(nextScreen);

    });

});


// FLOATING HEART GENERATOR

function makeHearts(amount = 100) {

    const symbols = ["♥", "♡", "💗", "💕", "💖", "💜"];

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.classList.add("rain-heart");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            (12 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        heart.style.animationDelay =
            Math.random() * 1.5 + "s";

        heartRain.appendChild(heart);

        heart.addEventListener("animationend", () => {

            heart.remove();

        });

    }

}


// HEART PARTY BUTTON

const heartButton = document.getElementById("heartParty");

heartButton.addEventListener("click", () => {

    makeHearts(120);

    heartCounter.textContent =
        "A whole sky full of love for you, Ava! ♡";

});


// RESTART WEBSITE

const restartButton = document.getElementById("restart");

restartButton.addEventListener("click", () => {

    clearInterval(typingTimer);

    heartRain.innerHTML = "";

    heartCounter.textContent = "";

    showScreen("welcome");

});
function playMusic() {
    const music = document.getElementById("backgroundMusic");
    music.play();
}