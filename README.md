# RosterFlow – Smart Roster Management System

A web-based roster management application built to help operations teams manage employees, brands, processes, pods, shifts, availability, leaves, and monthly schedules.

## Technology Stack

- Frontend: React.js, Vite, CSS
- Backend: Python, Flask
- Database: SQLite
- API: REST API

## Features

- Employee management
- Brand management
- Process management
- Pod and pod-lead management
- Leave management
- Employee availability and weekly offs
- Working calendar management
- Shift management
- Coverage rule management
- Monthly roster scheduling
- Roster editing and deletion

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
├── package.json
├── index.html
└── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js and npm
- Python 3

### 1. Clone the repository

```bash
git clone https://github.com/ajay04054/RosterFlow.git
cd RosterFlow
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Configure environment

Create a `.env` file in the project root using `.env.example` as a reference.

Set the backend API URL:

VITE_API_URL=http://127.0.0.1:5000

### 4. Install backend dependencies

```bash
pip install -r requirements.txt
```

```

### 4. Start the backend

```bash
python app.py
```

The backend runs at `http://127.0.0.1:5000`.

### 5. Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

## Database

RosterFlow uses SQLite. The database file is stored inside the `Backend` directory. The application creates the required tables when the backend starts.

## Assignment Approach

This application uses a React frontend, Flask REST API backend, and SQLite database. It provides separate management modules for workforce information and roster-related configurations. Scheduling and operational decisions can be managed through the application interface.

## Assignment Questions

Answers to the eight assessment questions will be added after reviewing the implemented scheduling logic and data model.

## Author

Ajay Rathod
