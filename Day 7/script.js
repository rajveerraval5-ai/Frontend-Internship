const students = [
    { name: "Raj", marks: 75 },
    { name: "Amit", marks: 45 },
    { name: "Rahul", marks: 35 }
];


let studentName = "Raj";

let studentMarks = 75;

let isPassed = true;

function checkResult(marks) {

    if (marks >= 40) {
        return "Pass";
    } 
    else {
        return "Fail";
    }

}

function showStudent(name, marks, result) {

    const studentList = document.getElementById("studentList");

    const studentDiv = document.createElement("div");

    studentDiv.className = "student";

    studentDiv.innerHTML = `
        <h3>${name}</h3>
        <p>Marks: ${marks}</p>
        <p class="${result === "Pass" ? "pass" : "fail"}">
            Result: ${result}
        </p>
    `;

    studentList.appendChild(studentDiv);

}

for (let i = 0; i < students.length; i++) {

    let name = students[i].name;

    let marks = students[i].marks;

    let result = checkResult(marks);

    showStudent(name, marks, result);

}

function addStudent() {

    const nameInput = document.getElementById("studentName");

    const marksInput = document.getElementById("studentMarks");

    const message = document.getElementById("message");

    let name = nameInput.value.trim();

    let marks = Number(marksInput.value);

    if (name === "" || marksInput.value === "") {
        message.innerText = "Please enter name and marks!";
        return;
    }

    if (marks < 0 || marks > 100) {
        message.innerText = "Marks must be between 0 and 100!";
        return;
    }

    let result = checkResult(marks);

    showStudent(name, marks, result);

    message.innerText = "";

    nameInput.value = "";

    marksInput.value = "";

}
