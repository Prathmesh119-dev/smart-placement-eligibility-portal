# 🎓 Smart Placement Eligibility Portal

A responsive web application that helps colleges and placement coordinators manage student records and instantly determine placement eligibility based on predefined academic criteria.

Built using **HTML, CSS, JavaScript, and Local Storage**, this project automates the initial screening process for campus placements.

---

## 🚀 Features

### Student Management

* Add new student records.
* Store:

  * Student Name
  * Roll Number
  * Department
  * CGPA
  * Number of Backlogs
  * 10th Percentage
  * 12th Percentage

### Placement Eligibility Checker

Students are automatically marked as eligible or not eligible based on the following criteria:

* CGPA ≥ 7.0
* Backlogs = 0
* 10th Percentage ≥ 60%
* 12th Percentage ≥ 60%

Eligibility Status:

* ✅ Eligible
* ❌ Not Eligible

### Dashboard Analytics

* Total Students
* Total Eligible Students
* Total Not Eligible Students

### Search Functionality

Search students by:

* Name
* Roll Number
* Department

### CSV Export

Export all student records into a downloadable CSV file.

### Local Storage Support

All data is saved in the browser using Local Storage and remains available after page refresh.

### Responsive Design

Optimized for:

* Desktop
* Tablet
* Mobile Devices

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Browser Local Storage API

---

## 📂 Project Structure

```text
Smart-Placement-Eligibility-Portal/
│
├── index.html
├── style.css
├── script.js
├── README.md

```

---

## ⚙️ Installation & Usage

### 1. Clone the Repository

```bash
git clone https://github.com/Prathmesh119-dev/smart-placement-eligibility-portal.git
```

### 2. Open the Project Folder

```bash
cd smart-placement-eligibility-portal
```

### 3. Run the Application

Simply open:

```text
index.html
```

in your preferred web browser.

No additional dependencies or installations are required.

---


### Dashboard

* Overview cards displaying placement statistics.

### Add Student Form

* Student registration interface.

### Student Records Table

* Eligibility status and actions.

### CSV Export

* Downloaded placement report.

---

## 🎯 Eligibility Logic

A student is considered eligible if:

```javascript
cgpa >= 7 &&
backlogs === 0 &&
tenth >= 60 &&
twelfth >= 60
```

Otherwise, the student is marked as **Not Eligible**.

---

## 💡 Future Enhancements

* Company-wise eligibility criteria
* Multiple placement drives
* Authentication system (Admin Login)
* Edit student details
* Import students using Excel/CSV
* Data visualization using Chart.js
* Firebase database integration
* PDF report generation
* Email notifications
* Cloud deployment

---

## 📚 Learning Outcomes

Through this project, you can gain practical experience in:

* DOM Manipulation
* Event Handling
* Form Validation
* Local Storage Management
* Responsive Web Design
* JavaScript Array Methods
* Data Export Techniques
* Building CRUD Applications

---

## 🤝 Contributing

Contributions are welcome.

To contribute:

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute it for educational and personal purposes.

---

## 👨‍💻 Author

**Prathmesh Surendra Pandey**

Third-Year Information Technology Engineering Student

Built as a portfolio project to demonstrate front-end development skills and practical problem-solving for placement management systems.
