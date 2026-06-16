
/* ==========================
   Smart Placement Eligibility Portal
   script.js
========================== */

/* DOM Elements */
const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");

const totalStudentsEl = document.getElementById("totalStudents");
const eligibleStudentsEl = document.getElementById("eligibleStudents");
const notEligibleStudentsEl = document.getElementById("notEligibleStudents");

const searchInput = document.getElementById("searchInput");
const exportBtn = document.getElementById("exportBtn");

/* Local Storage Key */
const STORAGE_KEY = "placementStudents";

/* Load Students */
let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

/* ==========================
   Eligibility Checker
========================== */

function checkEligibility(student) {
    return (
        student.cgpa >= 7 &&
        student.backlogs === 0 &&
        student.tenth >= 60 &&
        student.twelfth >= 60
    );
}

/* ==========================
   Save to Local Storage
========================== */

function saveStudents() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );
}

/* ==========================
   Dashboard Statistics
========================== */

function updateDashboard() {
    const total = students.length;

    const eligible = students.filter(student =>
        checkEligibility(student)
    ).length;

    const notEligible = total - eligible;

    totalStudentsEl.textContent = total;
    eligibleStudentsEl.textContent = eligible;
    notEligibleStudentsEl.textContent = notEligible;
}

/* ==========================
   Render Students
========================== */

function renderStudents(studentList = students) {

    studentTableBody.innerHTML = "";

    if (studentList.length === 0) {

        studentTableBody.innerHTML = `
            <tr>
                <td colspan="9" class="empty-state">
                    No student records found.
                </td>
            </tr>
        `;

        return;
    }

    studentList.forEach(student => {

        const isEligible = checkEligibility(student);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>

            <td>${student.rollNo}</td>

            <td>${student.department}</td>

            <td>${student.cgpa}</td>

            <td>${student.backlogs}</td>

            <td>${student.tenth}%</td>

            <td>${student.twelfth}%</td>

            <td>
                <span class="status ${
                    isEligible
                        ? "eligible"
                        : "not-eligible"
                }">
                    ${
                        isEligible
                            ? "✅ Eligible"
                            : "❌ Not Eligible"
                    }
                </span>
            </td>

            <td>
                <button
                    class="delete-btn"
                    onclick="deleteStudent('${student.id}')"
                >
                    Delete
                </button>
            </td>
        `;

        studentTableBody.appendChild(row);
    });
}

/* ==========================
   Add Student
========================== */

studentForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document
        .getElementById("name")
        .value
        .trim();

    const rollNo = document
        .getElementById("rollNo")
        .value
        .trim();

    const department = document
        .getElementById("department")
        .value;

    const cgpa = parseFloat(
        document.getElementById("cgpa").value
    );

    const backlogs = parseInt(
        document.getElementById("backlogs").value
    );

    const tenth = parseFloat(
        document.getElementById("tenth").value
    );

    const twelfth = parseFloat(
        document.getElementById("twelfth").value
    );

    /* Duplicate Roll Number Check */

    const duplicate = students.some(
        student =>
            student.rollNo.toLowerCase() ===
            rollNo.toLowerCase()
    );

    if (duplicate) {
        alert("Roll Number already exists.");
        return;
    }

    const student = {
        id: Date.now().toString(),

        name,
        rollNo,
        department,

        cgpa,
        backlogs,

        tenth,
        twelfth
    };

    students.push(student);

    saveStudents();

    renderStudents();

    updateDashboard();

    studentForm.reset();

    alert("Student added successfully!");
});

/* ==========================
   Delete Student
========================== */

function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this record?"
    );

    if (!confirmDelete) {
        return;
    }

    students = students.filter(
        student => student.id !== id
    );

    saveStudents();

    renderStudents();

    updateDashboard();
}

/* Make function accessible */
window.deleteStudent = deleteStudent;

/* ==========================
   Search Functionality
========================== */

searchInput.addEventListener("input", function () {

    const query = this.value
        .toLowerCase()
        .trim();

    const filteredStudents = students.filter(
        student =>
            student.name
                .toLowerCase()
                .includes(query)

            ||

            student.rollNo
                .toLowerCase()
                .includes(query)

            ||

            student.department
                .toLowerCase()
                .includes(query)
    );

    renderStudents(filteredStudents);
});

/* ==========================
   CSV Export
========================== */

exportBtn.addEventListener("click", function () {

    if (students.length === 0) {
        alert("No records available.");
        return;
    }

    const headers = [
        "Name",
        "Roll Number",
        "Department",
        "CGPA",
        "Backlogs",
        "10th Percentage",
        "12th Percentage",
        "Status"
    ];

    const csvRows = [];

    csvRows.push(headers.join(","));

    students.forEach(student => {

        const status = checkEligibility(student)
            ? "Eligible"
            : "Not Eligible";

        csvRows.push([
            `"${student.name}"`,
            `"${student.rollNo}"`,
            `"${student.department}"`,
            student.cgpa,
            student.backlogs,
            student.tenth,
            student.twelfth,
            `"${status}"`
        ].join(","));
    });

    const csvContent = csvRows.join("\n");

    const blob = new Blob(
        [csvContent],
        {
            type: "text/csv;charset=utf-8;"
        }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "placement_students.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
});

/* ==========================
   Initial Load
========================== */

renderStudents();

updateDashboard();

