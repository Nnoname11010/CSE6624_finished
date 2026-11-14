const clubs = [
{ name: "Robotics", room: "GUK201" },
{ name: "Debate", room: "GUK105" },
{ name: "Web Club", room: "GUK714" },
{ name: "Chess Club", room: "GUK314" },
{ name: "Music Club", room: "GUK302" },
];
const list = document.getElementById("list");
function renderClubs(items) {
    list.innerHTML = "";
    for (const club of items) {
        const li = document.createElement("li");
        li.textContent = club.name + " — " + club.room;
        list.appendChild(li);
    }
}
renderClubs(clubs);

const qEl = document.getElementById("q");
qEl.addEventListener("input", function () {
    const q = qEl.value.trim().toLowerCase();
    const filtered = clubs.filter(function (c) {
        return c.name.toLowerCase().includes(q);
    });
    renderClubs(filtered);
});