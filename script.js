
const snow = document.getElementById("snow");
const toggle = document.getElementById("toggle");
const amount = document.getElementById("amount");
const speed = document.getElementById("speed");

let enabled = true;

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
    toggle.textContent = enabled ? "Выключить снег" : "Включить снег";
    createSnow();
});

amount.addEventListener("input", createSnow);
speed.addEventListener("input", createSnow);

createSnow();