const quiz = [
    { q: "Table fee rule at Dice & Drinks?", opts: ["Free with 2 drinks", "3500kzt per person", "Members only"], a: 1 },
    { q: "Which game piece inspired our 'cup' logo?", opts: ["Dice", "Cards", "Map"], a: 0 },
    { q: "Which snack is banned near games?", opts: ["Pretzels", "Greasy cheese puffs", "Coffee"], a: 1 },
    { q: "How many games may you bring to the table?", opts: ["1", "3–4", "all"], a: 0 },
    { q: "What if a dice goes missing?", opts: ["Hide the box", "Tell the staff", "Use a coin"], a: 1 }
];
let idx = 0, score = 0, locked = false;
const $ = id => document.getElementById(id);
function load() {
    locked = false;
    $("feedback").textContent = "";
    $("next-btn").classList.add("hidden");
    $("options").innerHTML = "";
    $("status").textContent = `Question ${idx + 1} of 5 | Score: ${score}`;
    $("question").textContent = quiz[idx].q;
    quiz[idx].opts.forEach((text, i) => {
        const btn = document.createElement("button");
        btn.textContent = text;
        btn.onclick = () => check(i, btn);
        $("options").appendChild(btn);
    });
}
function check(choice, btn) {
    if (locked) return;
    locked = true;
    const win = choice === quiz[idx].a;
    if (win) score++;
    btn.classList.add(win ? "correct" : "wrong");
    $("feedback").textContent = win ? "Correct!" : "Wrong!";
    $("status").textContent = `Question ${idx + 1} of 5 | Score: ${score}`;
    const tag = document.createElement("span");
    tag.className = "badge";
    tag.textContent = `Q${idx + 1}: ${win ? "✓" : "✗"}`;
    $("log").appendChild(tag);
    $("next-btn").classList.remove("hidden");
}
$("next-btn").onclick = () => (++idx < quiz.length) ? load() : end();
$("reset-btn").onclick = () => { idx = 0; score = 0; $("log").innerHTML = ""; $("end-box").classList.add("hidden"); $("quiz-box").classList.remove("hidden"); load(); };
function end() {
    $("quiz-box").classList.add("hidden");
    $("end-box").classList.remove("hidden");
    $("final-score").textContent = `Final Score: ${score} / 5`;
}
load();