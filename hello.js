// Students array with 5 students
let students = [
    {name: "Alice", grade: 90},
    {name: "Bob", grade: 75},
    {name: "Charlie", grade: 88},
    {name: "Diana", grade: 92},
    {name: "Eve", grade: 78},
];

// Write your printAllStudents function here
function printAllStudents() {
    // Use a for loop to print each student
    for (i=0; i < students.length; i++) {
        console.log(students[i])
    }
}

// Write your calculateAverage function here
function calculateAverage(students) {
   let total = 0;
    for (let i = 0; i < students.length; i++) {
        total += students[i].grade;
    }
    return total / students.length;
}

// Test your code:
console.log("Initial students:\n");
printAllStudents();
console.log("\nAverage grade:", calculateAverage(students));


// Add a new student here (just add to the array directly)
students.push({name: "Ryan", grade: 95});

// Change the second student's grade to 85
students[1].grade = 85;

// Print updated results
console.log("\nUpdated list of students\n")
printAllStudents();
console.log("\nNew Average grade:", calculateAverage(students));