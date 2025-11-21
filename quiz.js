const questions = [
    { type: "mc", q: "5 + 5 = ?", options: ["8", "10", "11"], answer: "10" },
    { type: "mc", q: "Ibukota Indonesia?", options: ["Jakarta", "Bandung", "Surabaya"], answer: "Jakarta" },
    { type: "essay", q: "Sebutkan warna langit!", answer: "biru" },
    { type: "mc", q: "Hasil 12 × 3?", options: ["36", "48", "30"], answer: "36" },
    { type: "essay", q: "Apa ibu kota Jepang?", answer: "tokyo" },

    /* otomatis diulang sampai total 20 */
];

while (questions.length < 20) {
    questions.push(questions[Math.floor(Math.random() * 5)]);
}

let current = 0;
let timer = 15;
let interval = null;

const stack = document.getElementById("quizCardStack");
const progressBar = document.querySelector("#quizProgress::after");

function startQuiz() {
    stack.innerHTML = "";
    current = 0;

    for (let i = 0; i < questions.length; i++) {
        const card = document.createElement("div");
        card.classList.add("quiz-card");
        card.style.zIndex = 100 - i;

        const q = questions[i];

        card.innerHTML = `
            <h2>${q.q}</h2>
            ${
                q.type === "mc"
                ? q.options.map(o => `<div class='option'>${o}</div>`).join("")
                : `<input class='quiz-input' placeholder='Jawaban...'/>`
            }
        `;

        addSwipe(card);
        stack.appendChild(card);
    }

    startTimer();
}

function startTimer() {
    timer = 15;
    interval = setInterval(() => {
        timer--;
        document.getElementById("quizTimer").innerHTML = "⏳ " + timer + " detik";

        if (timer <= 0) nextCard();
    }, 1000);
}

function nextCard() {
    if (current >= questions.length) return;

    const card = stack.children[current];
    card.style.transform = "translateX(-120%) rotate(-10deg)";
    current++;

    if (current === questions.length) {
        clearInterval(interval);
        alert("Quiz selesai!");
    }
}

function addSwipe(card) {
    let startX = 0, currentX = 0;

    card.addEventListener("touchstart", e => {
        startX = e.touches[0].clientX;
        card.classList.add("dragging");
    });

    card.addEventListener("touchmove", e => {
        currentX = e.touches[0].clientX - startX;
        card.style.transform = `translateX(${currentX}px) rotate(${currentX / 20}deg)`;
    });

    card.addEventListener("touchend", e => {
        card.classList.remove("dragging");

        if (Math.abs(currentX) > 120) nextCard();
        else card.style.transform = "";
    });
}

document.addEventListener("DOMContentLoaded", startQuiz);
