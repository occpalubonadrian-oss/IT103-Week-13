
// Student Information
// Prepared by: Kent Adrian Palubon

// Array of Student Objects
let students = [
    { id: 101, name: "Kent Adrian Palubon", course: "BSIT", grade: 90 },
    { id: 102, name: "Maria Lopez", course: "BSED", grade: 85 },
    { id: 103, name: "Joshua Ramos", course: "BSIT", grade: 88 },
    { id: 104, name: "Angela Garcia", course: "BEED", grade: 92 },
    { id: 105, name: "Mark Villanueva", course: "BSIT", grade: 80 }
];

// Display Student Records
function renderTable() {
    let rows = document.getElementById("rows");

    rows.innerHTML = "";

    for (let i = 0; i < students.length; i++) {
        rows.innerHTML += `
            <tr>
                <td>${students[i].id}</td>
                <td>${students[i].name}</td>
                <td>${students[i].course}</td>
                <td>${students[i].grade}</td>
                <td>
                    <button class="delete-btn"
                    onclick="removeStudent(${students[i].id})">
                    Remove
                    </button>
                </td>
            </tr>
        `;
    }
}

// Add New Student
document.getElementById("addForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let newStudent = {
        id: Number(document.getElementById("studentId").value),
        name: document.getElementById("studentName").value,
        course: document.getElementById("course").value,
        grade: 0
    };

    students.push(newStudent);

    renderTable();
    this.reset();
});

// Edit Student Grade
document.getElementById("editForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let id = Number(document.getElementById("editId").value);
    let grade = Number(document.getElementById("newGrade").value);

    let student = students.find(student => student.id === id);

    if (student) {
        student.grade = grade;
        alert("Student grade updated successfully!");
        renderTable();
    } else {
        alert("Student ID not found!");
    }

    this.reset();
});

// Remove Student
function removeStudent(id) {
    students = students.filter(student => student.id !== id);

    renderTable();
}

// Initial Display
renderTable();
