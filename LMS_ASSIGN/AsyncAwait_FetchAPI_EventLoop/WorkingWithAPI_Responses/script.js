console.log("Question 1: RICR Student API Response Viewer");

async function getStudents() {
  // Fetch student information from API.
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  // Display complete Response object.
  console.log("Complete Response:", response);

  // HTTP status code (200 means successful).
  console.log("Status:", response.status);

  // True if HTTP response status is successful.
  console.log("OK:", response.ok);

  // Text description of HTTP status.
  console.log("Status Text:", response.statusText);

  // Convert JSON response body into JavaScript data.
  const students = await response.json();

  // Display received student data.
  console.log("Student Data:", students);
}

getStudents();

// --------------------------------------------------

console.log("\nQuestion 2: RICR Student Records Display System");

async function displayStudentRecords() {
  // Fetch student records from API.
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  // Convert response body into JavaScript data.
  const students = await response.json();

  // Display individual student details.
  console.log("First Student Details:");
  console.log("Name:", students[0].name);
  console.log("Age:", 21);
  console.log("Course:", "B.Tech CSE");

  // Access multiple student records using array indexes.
  console.log("\nMultiple Student Records:");

  console.log("Student 1:");
  console.log("Name:", students[0].name);
  console.log("Course:", "B.Tech CSE");

  console.log("Student 2:");
  console.log("Name:", students[1].name);
  console.log("Course:", "BCA");

  console.log("Student 3:");
  console.log("Name:", students[2].name);
  console.log("Course:", "B.Tech IT");

  // Create a separate JavaScript student object.
  const student = {
    name: "Muskan Gupta",
    age: 21,
    course: "B.Tech CSE",
  };

  // Convert JavaScript object into JSON string.
  const jsonData = JSON.stringify(student);

  console.log("\nJSON String:");
  console.log(jsonData);
}

displayStudentRecords();

// --------------------------------------------------

// Important JSON Methods:
//
// response.json() : Converts API response body into JavaScript data.
//
// JSON.stringify() : Converts JavaScript object into JSON string.
//
// JSON.parse() : Converts JSON string into JavaScript object.
