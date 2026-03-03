// ================= SECTIONS =================
const intro = document.getElementById("intro");
const heart = document.getElementById("heart");
const holi = document.getElementById("holi");
const message = document.getElementById("message");
const final = document.getElementById("final");
const finalMessageCard = document.getElementById("finalMessageCard");
const paragraph = document.getElementById("paragraph");

// ================= BUTTONS =================
const openBtn = document.getElementById("openBtn");
const openMessage = document.getElementById("openMessage");
const holdBtn = document.getElementById("holdBtn");
const lastThingBtn = document.getElementById("lastThingBtn");
const nextFromHoli = document.getElementById("nextFromHoli");
const shareBtn = document.getElementById("shareBtn");
const backBtn = document.getElementById("backBtn");

// ================= HEART =================
const heartOutline = document.querySelector(".heart-outline");
const colors = document.querySelectorAll(".color");
const heartMessage = document.getElementById("heartMessage");

let colorCount = 0;

// ================= SAFE COLOR POOL =================
const safeColors = [
    "#ff8fab", "#ffd670", "#80ed99", "#a0c4ff",
    "#ffafcc", "#ffc8dd", "#cdb4db", "#bde0fe",
    "#f72585", "#b5179e", "#7209b7", "#4361ee",
    "#ff4d6d", "#ffbe0b", "#00c2a8", "#8338ec"
];

function applyHeartTheme() {
    const shuffled = [...safeColors].sort(() => 0.5 - Math.random());

    colors.forEach((circle, index) => {
        circle.style.background = shuffled[index];
        circle.dataset.color = shuffled[index];
    });
}

// ================= OPEN INTRO =================
openBtn.addEventListener("click", () => {
    intro.classList.add("hidden");
    heart.classList.remove("hidden");
});

// ================= HEART COLORING =================
colors.forEach(color => {
    color.addEventListener("click", () => {

        const selectedColor = color.dataset.color;

        // Direct smooth color fill
        heartOutline.style.background = selectedColor;

        colorCount++;

        if (colorCount >= 4) {
            heartMessage.innerText = "Now that's colorful 💖";
            heartOutline.classList.add("heart-colored");
            heartMessage.classList.add("fade-in-text");

            setTimeout(() => {
                heart.classList.add("hidden");
                holi.classList.remove("hidden");

                const holiText = document.querySelector(".holi-text");
                if (holiText) {
                    holiText.classList.add("animate-holi-text");
                }
            }, 2000);
        }
    });
});

// ================= NEXT FROM HOLI =================
nextFromHoli.addEventListener("click", () => {
    holi.classList.add("hidden");
    message.classList.remove("hidden");
});

// ================= SPECIAL MESSAGE =================
const typedText = document.getElementById("typedText");

openMessage.addEventListener("click", () => {
    message.classList.add("hidden");
    paragraph.classList.remove("hidden");

    const text = "Happy Holi 🌈✨\n\nMay your life always be filled with bright colors, happiness, laughter, and endless smiles. Just like these colors today, I hope your days are always vibrant and beautiful.";

    let i = 0;
    typedText.innerHTML = "";

    const typing = setInterval(() => {
        typedText.innerHTML += text[i];
        i++;
        if (i >= text.length) {
            clearInterval(typing);
            lastThingBtn.classList.remove("hidden");
        }
    }, 35);
});

lastThingBtn.addEventListener("click", () => {
    paragraph.classList.add("hidden");
    final.classList.remove("hidden");
});

// ================= PRESS & HOLD =================
const progressBar = document.querySelector(".progress-bar");
const percentText = document.getElementById("percentText");

let progress = 0;
let holdInterval = null;

holdBtn.addEventListener("mousedown", startHold);
holdBtn.addEventListener("mouseup", cancelHold);
holdBtn.addEventListener("mouseleave", cancelHold);
holdBtn.addEventListener("touchstart", startHold);
holdBtn.addEventListener("touchend", cancelHold);

function startHold() {
    progress = 0;

    holdInterval = setInterval(() => {
        progress += 1;

        progressBar.style.width = progress + "%";
        percentText.innerText = progress + "%";

        if (progress >= 100) {
            clearInterval(holdInterval);

            final.classList.add("hidden");
            finalMessageCard.classList.remove("hidden");

            if (typeof confetti === "function") {
                confetti({
                    particleCount: 150,
                    spread: 100,
                    origin: { y: 0.6 }
                });
            }
        }
    }, 20);
}

function cancelHold() {
    clearInterval(holdInterval);
    progressBar.style.width = "0%";
    percentText.innerText = "0%";
}

// ================= SHARE =================
shareBtn.addEventListener("click", async () => {
    const shareData = {
        title: "Happy Holi 🌈",
        text: "A little Holi surprise just for you 🌸",
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.log("Share cancelled");
        }
    } else {
        navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard ✅");
    }
});

// ================= BACK TO START =================
backBtn.addEventListener("click", () => {

    // Hide all
    finalMessageCard.classList.add("hidden");
    final.classList.add("hidden");
    paragraph.classList.add("hidden");
    message.classList.add("hidden");
    holi.classList.add("hidden");
    heart.classList.add("hidden");

    // Reset progress
    progressBar.style.width = "0%";
    percentText.innerText = "0%";

    // Reset heart
    colorCount = 0;
    heartMessage.innerText = "";
    heartMessage.classList.remove("fade-in-text");
    heartOutline.style.background = "white";
    heartOutline.classList.remove("heart-colored");

    // Apply new random theme
    applyHeartTheme();

    // Show intro
    intro.classList.remove("hidden");
});

// ================= INITIAL LOAD =================
applyHeartTheme();