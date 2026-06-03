const events = [];

function addEvent(event) {
    events.push(event);
}

function registerUser(eventName) {
    console.log(`Registered for ${eventName}`);
}

function filterEventsByCategory(category) {

    return events.filter(
        event => event.category === category
    );
}

// Closure

function registrationCounter() {

    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const trackRegistration =
    registrationCounter();

console.log(trackRegistration());
console.log(trackRegistration());

// Callback Example

function searchEvents(callback) {
    callback(events);
}

searchEvents(data => console.log(data));