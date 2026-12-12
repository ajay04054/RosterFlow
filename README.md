# RosterFlow – Smart Roster Management System

A web-based roster management application designed to help operations teams manage employees, brands, processes, pods, shifts, availability, leaves, coverage requirements, and monthly schedules.

## Live Application

- **Application:** https://roster-flow-qfmdxcr0m-ajay-projects11.vercel.app
- **GitHub Repository:** https://github.com/ajay04054/RosterFlow

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Python, Flask |
| Database | SQLite |
| Communication | REST APIs |
| Frontend Hosting | Vercel |
| Backend Hosting | PythonAnywhere |

## Features

- Employee management (Add, View, Edit, Delete)
- Brand management
- Process management
- Pod and pod-lead management
- Leave management
- Employee availability and weekly offs
- Working calendar management
- Shift management
- Coverage rule management
- Monthly roster generation
- Manual roster assignment
- Roster editing and deletion
- Shift conflict and rest-period checks
- Coverage reporting

## Project Structure

```text
RosterFlow/
├── Backend/
│   ├── app.py
│   ├── database.py
│   └── rosterflow.db
├── src/
│   ├── components/
│   └── App.jsx
├── public/
├── package.json
├── package-lock.json
├── requirements.txt
├── index.html
├── vite.config.js
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js and npm
- Python 3
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ajay04054/RosterFlow.git
cd RosterFlow
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure the environment

Create a `.env` file in the project root and add:

```env
VITE_API_URL=http://127.0.0.1:5000
```

This URL is for local development. For deployment, configure `VITE_API_URL` with the deployed backend URL in the frontend hosting environment.

### 4. Install backend dependencies

From the project root, run:

```bash
pip install -r requirements.txt
```

### 5. Start the backend

```bash
cd Backend
python app.py
```

The Flask backend runs at:

`http://127.0.0.1:5000`

### 6. Start the frontend

Open another terminal in the project root and run:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## Database

RosterFlow uses SQLite for storing core application information.

The database file is located inside the `Backend` directory. Database tables are created when the Flask backend starts.

The database includes tables for employees, brands, processes, pods, leaves, availability, working calendars, shifts, coverage rules, and rosters.

---

# Assignment Questions and Answers

## 1. How did you model employees, brands, processes, pods, and their relationships?

The application uses SQLite tables to organize employee and operational information.

- **Employees:** Each employee has an employee ID, name, brand, process, pod, and pod-lead information.
- **Brands:** Maintains the list of available brands.
- **Processes:** Maintains the list of operational processes.
- **Pods:** Stores pod names and their pod leads.

In the current implementation, each employee record stores one assigned brand, one process, and one pod. These assignments are stored as text values in the employee table, while the corresponding brand, process, and pod lists are maintained separately.

This provides a simple structure for managing the sample workforce. A future version could use relational IDs and mapping tables to support employees working across multiple brands or processes.

## 2. How does roster generation work, and how do you determine whether constraints are satisfied?

The monthly roster generation feature uses employee information, shift details, availability, approved leave, working calendars, and coverage rules.

The process works as follows:

1. The user selects the month for which the roster needs to be generated.
2. The system checks whether employees, shifts, and coverage rules are available.
3. It iterates through the dates of the selected month.
4. For each coverage rule, it calculates how many additional employees are required for the process and shift.
5. It identifies eligible employees based on their process and availability.
6. It excludes employees who are on their configured weekly off, have approved leave, or have a brand holiday.
7. It checks existing assignments for overlapping shifts and the minimum 11-hour rest period.
8. Eligible employees are selected based on their current assignment counts, and roster assignments are saved.

The system also tracks staffing shortages when it cannot find enough eligible employees to satisfy a coverage rule.

The current implementation uses rule-based scheduling checks rather than a full mathematical optimization solver.

## 3. What is the difference between single-resource brands and multi-employee brands?

A single-resource brand depends on one dedicated employee for its required work, whereas a multi-employee brand has multiple employees available to support its operational requirements.

In the current implementation, the employee table associates each employee with one brand and one process. Multiple employees can be assigned to the same brand through separate employee records.

The roster generator selects employees according to the configured process and availability. If only one eligible employee is available for a requirement, the system can assign that employee when the scheduling constraints are satisfied.

Explicit single-resource or multi-employee brand classification and dedicated brand-level allocation rules can be added as future enhancements.

## 4. What happens if an employee manages all processes for a brand but is unavailable on a required working day?

The system checks employee availability before creating a roster assignment.

An employee is treated as unavailable if the date falls on their configured weekly off, an approved leave period, or a holiday configured for their brand.

During monthly roster generation, the system searches for other eligible employees belonging to the required process.

If another eligible employee is available, that employee may be assigned. If no suitable employee is available, the system records a staffing shortage instead of assigning the unavailable employee.

For a brand that depends on only one employee, this shortage would require manual review or additional staffing.

## 5. How do you handle conflicting requirements or insufficient staffing?

RosterFlow uses scheduling validation and coverage checks to identify common scheduling problems.

The application checks for:

- Overlapping shifts for the same employee.
- Less than 11 hours of rest between assignments.
- Employee weekly offs.
- Approved leave.
- Configured brand holidays.
- Insufficient employees for a coverage requirement.

When a manual assignment violates an availability or shift constraint, the application displays an alert and prevents that assignment from being saved.

During monthly generation, the system selects eligible employees and tracks any remaining staffing shortage.

Managers can review the roster and make manual adjustments when operational requirements cannot be satisfied automatically.

## 6. Which processes are automated, and which require human control? Why?

**Automated functions:**

- Loading and saving supported employee and operational records through APIs.
- Checking employee availability during roster assignment.
- Checking approved leave and configured holidays.
- Checking shift overlaps and minimum rest periods.
- Generating monthly roster assignments based on configured coverage rules.
- Tracking staffing shortages.
- Producing coverage reports.

**Human-controlled functions:**

- Adding and maintaining employee information.
- Configuring brands, processes, pods, and pod leads.
- Defining shifts and coverage requirements.
- Maintaining leave, availability, and working-calendar information.
- Reviewing generated rosters.
- Making manual roster assignments and adjustments.
- Resolving staffing shortages and exceptional operational situations.

This combination provides scheduling assistance while allowing managers to retain control over operational decisions.

## 7. What changes would you make if the company doubled its team size and brand count?

If the number of employees and brands doubled, I would focus on scalability, data organization, and performance.

The following improvements would be considered:

1. Move from SQLite to a production database such as PostgreSQL.
2. Introduce proper relational IDs and mapping tables for employee-brand, employee-process, and employee-pod relationships.
3. Add database indexes to improve query performance.
4. Improve the roster-generation algorithm to handle larger employee groups and more complex scheduling constraints.
5. Introduce role-based access control for managers and administrators.
6. Add pagination, filtering, and search for large employee and roster lists.
7. Improve logging, error handling, monitoring, and automated testing.

These changes would help the application support a larger workforce and more complex business requirements.

## 8. What would you improve first if you had one additional week?

I would first improve the roster-generation algorithm and its constraint handling.

The next version could support more advanced scheduling rules, including explicit single-resource and multi-employee brand relationships, better distribution of assignments, and more detailed shortage reporting.

I would also improve validation for exceptional cases and add automated tests for employee availability, leave, shift conflicts, rest periods, and coverage requirements.

This would make roster generation more reliable and easier to maintain.

---

## Future Enhancements

- Advanced constraint-based roster optimization.
- Explicit brand-resource relationship management.
- Automated notifications for roster changes.
- Role-based access control.
- Improved workforce analytics and reporting.
- Enhanced scheduling validation and automated tests.

## Author

**Ajay Rathod**

Smart Roster Management System – Internship Assessment Project.
