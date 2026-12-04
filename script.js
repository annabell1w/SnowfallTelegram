
const snow = document.getElementById("snow");
const toggle = document.getElementById("toggle");
const amount = document.getElementById("amount");
const speed = document.getElementById("speed");

let enabled = true;

// СНЕГ

function createSnow() {
    snow.innerHTML = "";

    if (!enabled) return;

    for (let i = 0; i < Number(amount.value); i++) {
        const flake = document.createElement("div");

        flake.className = "snowflake";
        flake.textContent = "❄";
        flake.style.left = Math.random() * 100 + "%";
        flake.style.fontSize = (8 + Math.random() * 15) + "px";
        flake.style.animationDuration =
            (Number(speed.value) + Math.random() * 5) + "s";
        flake.style.animationDelay =
            (-Math.random() * 15) + "s";

        snow.appendChild(flake);
    }
}

toggle.addEventListener("click", () => {
    enabled = !enabled;
    toggle.textContent = enabled
        ? "Выключить снег"
        : "Включить снег";

    createSnow();
});

amount.addEventListener("input", createSnow);
speed.addEventListener("input", createSnow);

createSnow();

// ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ

const screens = document.querySelectorAll(".screen");

function showScreen(name) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(name + "Screen").classList.add("active");

    if (name !== "catch") {
        stopCatch();
    }
}

document.getElementById("openGames").addEventListener("click", () => {
    showScreen("games");
});

document.querySelectorAll("[data-game]").forEach(button => {
    button.addEventListener("click", () => {
        const game = button.dataset.game;
        showScreen(game);
    });
});

document.querySelectorAll("[data-back]").forEach(button => {
    button.addEventListener("click", () => {
        showScreen(button.dataset.back);
    });
});

// ИГРА 1: ЛОВИ СНЕЖИНКИ

// ИГРА 1: ЛОВИ СНЕЖИНКИ

const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const catchMessage = document.getElementById("catchMessage");
const startCatch = document.getElementById("startCatch");

let score = 0;
let time = 60;
let gameRunning = false;
let timerInterval = null;
let spawnInterval = null;

function spawnFlake() {
    if (!gameRunning) return;

    const flake = document.createElement("button");

    flake.type = "button";
    flake.className = "catch-flake";
    flake.textContent = "❄️";
    flake.setAttribute("aria-label", "Поймать снежинку");

    const maxLeft = Math.max(0, gameArea.clientWidth - 58);

    flake.style.left = Math.random() * maxLeft + "px";
    flake.style.animationDuration =
        (2.5 + Math.random() * 1.2) + "s";

    // Ловим сразу при касании, а не ждём обычного клика
    flake.addEventListener("pointerdown", (event) => {
        event.preventDefault();

        if (!gameRunning || flake.dataset.caught) return;

        flake.dataset.caught = "true";

        score++;
        scoreText.textContent = score;

        flake.remove();
    });

    flake.addEventListener("animationend", () => {
        flake.remove();
    });

    gameArea.appendChild(flake);
}

function stopCatch() {
    gameRunning = false;

    clearInterval(timerInterval);
    clearInterval(spawnInterval);

    gameArea.innerHTML = "";
    startCatch.disabled = false;
}

function finishCatch() {
    gameRunning = false;

    clearInterval(timerInterval);
    clearInterval(spawnInterval);

    gameArea.innerHTML = "";

    catchMessage.textContent =
        "🎉 Отлично! Ты поймал(а) " + score + " снежинок!";

    startCatch.textContent = "Играть ещё раз";
    startCatch.disabled = false;
}

startCatch.addEventListener("click", () => {
    stopCatch();

    score = 0;
    time = 60;
    gameRunning = true;

    scoreText.textContent = score;
    timerText.textContent = time;

    catchMessage.textContent = "❄️ Лови снежинки!";
    startCatch.textContent = "Игра идёт...";
    startCatch.disabled = true;

    // Игровой снег работает независимо от обычного снега
    spawnFlake();

    spawnInterval = setInterval(spawnFlake, 550);

    timerInterval = setInterval(() => {
        time--;

        timerText.textContent = time;

        if (time <= 0) {
            finishCatch();
        }
    }, 1000);
});


// ИГРА 2: УКРАСЬ ЁЛКУ

const tree = document.getElementById("tree");

document.querySelectorAll("[data-decoration]").forEach(button => {
    button.addEventListener("click", () => {
        const decoration = document.createElement("span");

        decoration.className = "tree-decoration";
        decoration.textContent = button.dataset.decoration;

        decoration.style.left = (15 + Math.random() * 70) + "%";
        decoration.style.top = (15 + Math.random() * 70) + "%";

        tree.appendChild(decoration);
    });
});

document.getElementById("clearTree").addEventListener("click", () => {
    tree.querySelectorAll(".tree-decoration").forEach(item => {
        item.remove();
    });
});

// ИГРА 3: СЛЕПИ СНЕГОВИКА

const defaultSnowman = {
    hat: "🎩",
    scarf: "🧣",
    nose: "🥕",
    eyes: "👀",
    buttons: "⚫"
};

function setSnowmanPart(part, value) {
    const elements = {
        hat: "snowmanHat",
        scarf: "snowmanScarf",
        nose: "snowmanNose",
        eyes: "snowmanEyes",
        buttons: "snowmanButtons"
    };

    const element = document.getElementById(elements[part]);

    if (element) {
        element.textContent = value;
    }
}

document.querySelectorAll("[data-part]").forEach(button => {
    button.addEventListener("click", () => {
        setSnowmanPart(
            button.dataset.part,
            button.dataset.value
        );
    });
});

document.getElementById("resetSnowman").addEventListener("click", () => {
    Object.entries(defaultSnowman).forEach(([part, value]) => {
        setSnowmanPart(part, value);
    });
});

