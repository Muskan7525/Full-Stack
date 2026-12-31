console.log("Question 1: RICR Student Resource Request System");

// URL identifies the student information resource.
let studentAPI = "https://jsonplaceholder.typicode.com/users/1";

// fetch() initiates a network request and returns a Promise.
let studentRequest = fetch(studentAPI);

console.log("Student request initiated");

// Passing URL directly inside fetch().
let anotherRequest = fetch("https://jsonplaceholder.typicode.com/users/2");

console.log("Another student request initiated");

// Both variables store Promise objects.
console.log("Student Request:", studentRequest);
console.log("Another Request:", anotherRequest);

// --------------------------------------------------

console.log("\nQuestion 2: RICR Course Resource Request Demonstration");

// URL for course information.
let courseURL = "https://jsonplaceholder.typicode.com/posts/1";

// URL for weather information.
let weatherURL =
  "https://api.open-meteo.com/v1/forecast?latitude=23.17&longitude=79.93&current=temperature_2m";

// Initiating course request.
let courseRequest = fetch(courseURL);

console.log("Course request initiated");

// Initiating weather request.
let weatherRequest = fetch(weatherURL);

console.log("Weather request initiated");

// JavaScript continues executing without waiting
// for network requests to complete.
console.log("Other operations can continue...");
console.log("Both requests are running in background");

// Displaying Promise objects.
console.log("Course Request:", courseRequest);
console.log("Weather Request:", weatherRequest);
