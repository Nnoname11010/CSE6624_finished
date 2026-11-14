const form = document.getElementById("form");
const input = document.getElementById("item");
const list = document.getElementById("list");
const emptyEl = document.getElementById("empty");
function updateEmptyState() {
    if (list.children.length === 0) {
        emptyEl.style.display = "block";
    } 
    else {
    emptyEl.style.display = "none";
    }
}
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "del";
    li.addEventListener("click", function () {
        li.classList.toggle("done");
    });
    delBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        li.remove();
        updateEmptyState();
    });
    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
    input.value = "";
    updateEmptyState();
});
updateEmptyState();