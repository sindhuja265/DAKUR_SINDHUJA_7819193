const spinner =
    document.createElement("div");

spinner.textContent = "Loading...";

document.body.appendChild(spinner);

fetch("events.json")
.then(response => response.json())
.then(data => {

    console.log(data);
})
.catch(error => {

    console.error(error);
});

// Async Await

async function loadEvents() {

    try {

        const response =
            await fetch("events.json");

        const data =
            await response.json();

        console.log(data);

    } catch(error) {

        console.error(error);
    }
}

loadEvents();