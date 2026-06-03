const events = [
    {
        name: "Music Night",
        category: "Music"
    }
];

function createEvent(
    name = "Untitled"
) {

    return {
        name
    };
}

const { name, category } =
    events[0];

console.log(name);
console.log(category);

const clonedEvents =
    [...events];

console.log(clonedEvents);