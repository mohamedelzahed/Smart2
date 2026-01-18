const units = [
    { s: "k", p: 3 }, { s: "m", p: -3 }, { s: "μ", p: -6 },
    { s: "n", p: -9 }, { s: "c", p: -2 }, { s: "d", p: -1 }
];

let state = { level: 1, score: 0, correctCount: 0, currentQ: null, gameActive: true };

// تفعيل زر البدء
document.getElementById("beginGameBtn").onclick = function() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("mainWrapper").classList.remove("hidden");
    render(); 
};

function generateQuestion() {
    const base = ["m", "g", "s"][Math.floor(Math.random() * 3)];
    const u1 = units[Math.floor(Math.random() * units.length)];
    const u2 = units[Math.floor(Math.random() * units.length)];
    if(u1 === u2) return generateQuestion();

    const val = (Math.random() * 9 + 1).toFixed(1);
    const diff = u1.p - u2.p;

    return {
        qText: `${val}${u1.s}${base} = <span class="dots">....</span> ${u2.s}${base}`,
        correct: `${val}×10<sup>${diff}</sup>`,
        answers: shuffle([
            `${val}×10<sup>${diff}</sup>`,
            `${val}×10<sup>${-diff}</sup>`,
            `${val}×10<sup>${diff + 1}</sup>`,
            `${val}×10<sup>${diff - 1}</sup>`
        ])
    };
}

function render() {
    if(!state.gameActive) return;
    state.currentQ = generateQuestion();
    document.getElementById("questionCard").innerHTML = `<div class="math-q">${state.currentQ.qText}</div>`;
    const box = document.getElementById("optionsBox");
    box.innerHTML = "";
    document.getElementById("nextBtn").disabled = true;
    document.getElementById("feedback").textContent = "";

    state.currentQ.answers.forEach(ans => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = ans;
        btn.onclick = () => check(ans, btn);
        box.appendChild(btn);
    });
}

function check(ans, btn) {
    if(ans === state.currentQ.correct) {
        btn.style.background = "#4caf50"; btn.style.color = "white";
        state.score += 20; state.correctCount++;
        document.getElementById("feedback").textContent = "✅ عمل ممتاز!";
        document.getElementById("characterSpeech").textContent = "إجابة ذكية جداً!";
    } else {
        btn.style.background = "#f44336"; btn.style.color = "white";
        document.getElementById("feedback").textContent = "❌ حاول مرة أخرى!";
        document.getElementById("characterSpeech").textContent = "ركز في فرق الأسس!";
    }
    document.querySelectorAll(".option-btn").forEach(b => b.disabled = true);
    document.getElementById("nextBtn").disabled = false;
    updateStats();
}

function updateStats() {
    document.getElementById("level").textContent = state.level;
    document.getElementById("score").textContent = state.score;
    document.getElementById("correctCount").textContent = state.correctCount;
}

document.getElementById("nextBtn").onclick = () => {
    if(state.correctCount >= 5) {
        state.level++;
        state.correctCount = 0;
        alert("رائع! أنت الآن في المستوى " + state.level);
    }
    render();
};

document.getElementById("endBtn").onclick = () => {
    state.gameActive = false;
    const card = document.getElementById("questionCard");
    card.innerHTML = `
        <h2 style="font-size:3rem; color:var(--gold);">Smart Game 🏆</h2>
        <p style="font-size:2rem;">مجموع النقاط: ${state.score}</p>
        <p style="font-size:1.5rem;">المستوى النهائي: ${state.level}</p>
    `;
    document.getElementById("optionsBox").innerHTML = "";
    document.getElementById("nextBtn").disabled = true;
};

function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }
document.getElementById("restartBtn").onclick = () => location.reload();