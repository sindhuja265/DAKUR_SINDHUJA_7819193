document
.getElementById("registerForm")
.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const form =
            event.target;

        const name =
            form.elements.name.value;

        const email =
            form.elements.email.value;

        if (
            !name ||
            !email
        ) {

            document
            .getElementById("error")
            .textContent =
                "All fields required";

            return;
        }

        console.log(
            name,
            email
        );
    }
);