const events = [];

events.push({
    name: "Music Night",
    category: "Music"
});

events.push({
    name: "Baking Workshop",
    category: "Workshop"
});

const musicEvents =
    events.filter(
        event => event.category === "Music"
    );

console.log(musicEvents);

const displayCards =
    events.map(
        event => `Workshop on ${event.name}`
    );

console.log(displayCards);