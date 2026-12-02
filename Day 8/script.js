
// 1. Create Array of Objects

let students = [
    { name: "Rahul", marks: 75, result: "Pass" },
    { name: "Priya", marks: 88, result: "Pass" },
    { name: "Amit", marks: 32, result: "Fail" }
];


// 2. Add Student Function

function addStudent() {

    let name = document.getElementById("studentName").value;
    let marks = Number(document.getElementById("studentMarks").value);

    if (name.trim() === "" || document.getElementById("studentMarks").value === "") {
        alert("Please enter student name and marks!");
        return;
    }

    if (marks < 0 || marks > 100) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    // Create Object

    let result = marks >= 40 ? "Pass" : "Fail";

    let student = {
        name: name,
        marks: marks,
        result: result
    };

    // Add Object into Array

    students.push(student);

    // Clear Inputs

    document.getElementById("studentName").value = "";
    document.getElementById("studentMarks").value = "";

    // Update Display

    displayStudents();
}


// 3. Display Students

function displayStudents() {

    let studentList = document.getElementById("studentList");

    studentList.innerHTML = "";

    students.forEach(function(student) {

        studentList.innerHTML += `
            <div class="student">
                <span><b>${student.name}</b></span>
                <span>Marks: ${student.marks}</span>
                <span class="${student.result === "Pass" ? "pass" : "fail"}">
                    ${student.result}
                </span>
            </div>
        `;

    });

    // 4. Calculate Summary

    let total = students.length;

    let pass = 0;
    let fail = 0;

    students.forEach(function(student) {

        if (student.result === "Pass") {
            pass++;
        } else {
            fail++;
        }

    });

    document.getElementById("totalStudents").innerText = total;
    document.getElementById("passCount").innerText = pass;
    document.getElementById("failCount").innerText = fail;

}


// 5. Display Initial Data

displayStudents();
