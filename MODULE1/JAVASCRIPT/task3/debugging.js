function submitForm() {

    console.log(
        "Step 1: Form Started"
    );

    const payload = {

        name: "John",
        event: "Music Night"
    };

    console.log(
        "Step 2: Payload",
        payload
    );

    debugger;

    fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {

            method: "POST",

            body:
                JSON.stringify(payload),

            headers: {

                "Content-Type":
                "application/json"
            }
        }
    )
    .then(response =>
        response.json()
    )
    .then(data => {

        console.log(
            "Step 3: Success",
            data
        );
    });
}