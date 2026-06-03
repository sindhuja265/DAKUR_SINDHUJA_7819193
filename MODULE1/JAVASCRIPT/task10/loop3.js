const events = [
    { name: "Music Night", seats: 10, upcoming: true },
    { name: "Old Workshop", seats: 0, upcoming: false }
];

events.forEach(event => {

    if (event.upcoming && event.seats > 0) {
        console.log(event.name);
    }
});

function register(event) {

    try {

        if (event.seats <= 0) {
            throw new Error("No seats available");
        }

        event.seats--;

        console.log("Registration Successful");

    } catch(error) {

        console.error(error.message);
    }
}

register(events[0]);