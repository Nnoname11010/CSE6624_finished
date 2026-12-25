const games = [
    {
        category: "Party Games & Social Deduction",
        items: [
            "Imaginarium", "Bunker", "Mafia", "Alias", "Spyfall", "Codenames", "Exploding Kittens", "Trial by Trolley"
        ]
    },
    {
        category: "Cozy & Gateway Games",
        items: [
            "Monopoly", "Jenga", "Carcassonne", "Ticket to Ride", "Catan", "Machi Koro", "Citadels", "Outfoxed"
        ]
    },
    {
        category: "Quick Filler Card Games",
        items: [
            "UNO", "UNO Flip", "Spot It!", "Point Salad", "Grizzly Gears", "Bang!", "Munchkin", "Loonacy"
        ]
    },
    {
        category: "Modern Strategy & Deep Vibe",
        items: [
            "Wingspan", "Terraforming Mars", "Dune: Imperium", "Everdell", "Azul", "Root", "7 Wonders: Duel", "Pandemic", "Spirit Island", "Eldritch Horror", "Exit-quest"
        ]
    }
];
const listContainer = document.getElementById("list");
const buttonContainer = document.getElementById("filter-buttons");
function displayGames(gamesToShow) {
    listContainer.innerHTML = "";
    gamesToShow.forEach(group => {
        const title = document.createElement("h4");
        title.textContent = group.category;
        title.className = "game-group-title";
        const ul = document.createElement("ul");
        ul.innerHTML = group.items.map(game => `<li>${game}</li>`).join("");
        listContainer.appendChild(title);
        listContainer.appendChild(ul);
    });
}
function createButtons() {
    const allBtn = document.createElement("button");
    allBtn.textContent = "Show All";
    allBtn.className = "filter-btn active";
    allBtn.addEventListener("click", () => {
        setActiveButton(allBtn);
        displayGames(games);
    });
    buttonContainer.appendChild(allBtn);
    games.forEach(group => {
        const btn = document.createElement("button");
        btn.textContent = group.category;
        btn.className = "filter-btn";
        btn.addEventListener("click", () => {
            setActiveButton(btn);
            const filtered = games.filter(item => item.category === group.category);
            displayGames(filtered);
        });
        buttonContainer.appendChild(btn);
    });
}
function setActiveButton(activeBtn) {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    activeBtn.classList.add("active");
}
createButtons();
displayGames(games);