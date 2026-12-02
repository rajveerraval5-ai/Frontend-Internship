
// 1. Create Employee Array

let employees = [];


// 2. Select HTML Elements

const employeeForm = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");
const message = document.getElementById("message");


// 3. Form Submit Event

employeeForm.addEventListener("submit", function(event) {

    // Prevent Page Refresh

    event.preventDefault();


    // Get Form Values

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value;
    let salaryValue = document.getElementById("salary").value;
    let salary = Number(salaryValue);


    // 4. Form Validation

    if (name === "") {
        showMessage("Please enter employee name!", "red");
        return;
    }

    if (email === "") {
        showMessage("Please enter email address!", "red");
        return;
    }

    if (!emailInputIsValid(email)) {
        showMessage("Please enter a valid email!", "red");
        return;
    }

    if (department === "") {
        showMessage("Please select department!", "red");
        return;
    }

    if (salaryValue === "" || salary <= 0) {
        showMessage("Salary must be greater than 0!", "red");
        return;
    }


    // 5. Create Employee Object

    let employee = {
        id: Date.now(),
        name: name,
        email: email,
        department: department,
        salary: salary
    };


    // 6. Store Object in Array

    employees.push(employee);


    // 7. Show Success Message

    showMessage("Employee Registered Successfully!", "green");


    // Clear Form

    employeeForm.reset();


    // Display Employees

    displayEmployees();

});


// Email Validation Function

function emailInputIsValid(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}


// Show Message Function

function showMessage(text, color) {

    message.textContent = text;
    message.style.color = color;

}


// 8. Display Employee List

function displayEmployees() {

    employeeList.innerHTML = "";

    employees.forEach(function(employee) {

        let card = document.createElement("div");
        card.className = "employee";

        let details = document.createElement("div");

        let heading = document.createElement("h3");
        heading.textContent = employee.name;

        let email = document.createElement("p");
        email.textContent = "Email: " + employee.email;

        let department = document.createElement("p");
        department.textContent = "Department: " + employee.department;

        let salary = document.createElement("p");
        salary.textContent = "Salary: ₹" + employee.salary.toLocaleString("en-IN");

        details.append(heading, email, department, salary);

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.dataset.id = employee.id;

        card.append(details, deleteButton);

        employeeList.appendChild(card);

    });


    // Update Statistics

    updateStatistics();

}


// 9. Update Statistics

function updateStatistics() {

    let total = employees.length;

    let totalSalary = 0;
    let highestSalary = 0;

    employees.forEach(function(employee) {

        totalSalary += employee.salary;

        if (employee.salary > highestSalary) {
            highestSalary = employee.salary;
        }

    });

    let averageSalary = total > 0
        ? totalSalary / total
        : 0;

    document.getElementById("totalEmployees").textContent = total;

    document.getElementById("averageSalary").textContent =
        "₹" + Math.round(averageSalary).toLocaleString("en-IN");

    document.getElementById("highestSalary").textContent =
        "₹" + highestSalary.toLocaleString("en-IN");

}


// 10. Delete Employee using Click Event

employeeList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-btn")) {

        let id = Number(event.target.dataset.id);

        employees = employees.filter(function(employee) {
            return employee.id !== id;
        });

        displayEmployees();

    }

});


// 11. Input Event

document.getElementById("name").addEventListener("input", function() {

    message.textContent = "";

});


// 12. Change Event

document.getElementById("department").addEventListener("change", function() {

    if (this.value !== "") {
        showMessage("Selected Department: " + this.value, "blue");
    }

});


// Initial Display

displayEmployees();
