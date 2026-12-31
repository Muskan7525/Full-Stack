console.log("Question 1: RICR Student Data Retrieval System");

function getStudentData() {
  return new Promise((resolve, reject) => {
    let success = true;

    if (success) {
      resolve({
        name: "Muskan Gupta",
        rollNo: 101,
        course: "B.Tech CSE",
        college: "RICR",
      });
    } else {
      reject("Student information is unavailable.");
    }
  });
}

async function displayStudentData() {
  try {
    const student = await getStudentData();

    console.log("Student Information:");
    console.log(student);
  } catch (error) {
    console.log("Error:", error);
  }
}

// Question 2
async function main() {
  await displayStudentData();

  console.log("\nQuestion 2: RICR Course Information Loading Manager");

  function loadCourseInformation() {
    return new Promise((resolve, reject) => {
      let success = true;

      if (success) {
        resolve({
          courseName: "Full Stack Development",
          duration: "6 Months",
          instructor: "JavaScript Trainer",
        });
      } else {
        reject("Course information could not be loaded.");
      }
    });
  }

  async function displayCourseInformation() {
    try {
      const course = await loadCourseInformation();

      console.log("Course Information:");
      console.log(course);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      console.log("Course loading operation finished.");
    }
  }

  await displayCourseInformation();
}

main();
