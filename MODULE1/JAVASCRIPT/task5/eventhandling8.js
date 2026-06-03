document
.getElementById("registerBtn")
.onclick = () => {

    alert("Registered");
};

document
.getElementById("category")
.onchange = event => {

    console.log(
        event.target.value
    );
};

document
.getElementById("search")
.addEventListener(
    "keydown",
    event => {

        console.log(event.key);
    }
);