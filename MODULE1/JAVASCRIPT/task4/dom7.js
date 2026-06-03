const container =
    document.querySelector("#container");

const card =
    document.createElement("div");

card.textContent =
    "Community Music Festival";

container.appendChild(card);

function updateUI() {
    card.textContent =
        "Registered Successfully";
}