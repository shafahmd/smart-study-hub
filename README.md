# 📚 Smart Study Hub

A full-stack web application that helps university students manage their **subjects, assignments, and study notes** in one place.

Built for **IT2234 – Web Services and Technology** | ICA-03 | Level 2 IT

---

## 🔍 Problem Description

Students often struggle to keep track of multiple subjects, assignment deadlines, and scattered study notes across different apps and notebooks. This leads to missed de adlines and poor time management during exam periods.

## 💡 Proposed Solution

Smart Study Hub is a RESTful API backend (Node.js + Express + MongoDB) with an optional React.js frontend that allows students to:

- Manage all their subjects in one place
- Create and track tasks/assignments with deadlines and priorities
- Store and organize study notes linked to each subject
- Filter tasks by status or priority

---

## ✨ Features

- ✅ Full CRUD for Subjects, Tasks, and Notes
- 🔗 Tasks and Notes are linked to a Subject
- 🔍 Filter tasks by `status` and `priority`
- ⚠️ Overdue task highlighting in the frontend
- 🏷️ Tag-based organization for study notes
- ✔️ Input validation and proper error handling
- 📱 Clean, responsive React frontend (bonus)

---

## 🛠️ Technologies Used

| Layer     | Technology             |
|-----------|------------------------|
| Backend   | Node.js, Express.js    |
| Database  | MongoDB Atlas, Mongoose|
| Frontend  | React.js, Vite, Axios  |
| Testing   | Postman                |
| Version Control | GitHub           |

---

## 📁 Project Structure

```
smart-study-hub/
├── backend/
│   ├── models/          # Mongoose schemas (Subject, Task, Note)
│   ├── routes/          # Express route definitions
│   ├── controllers/     # Business logic for each resource
│   ├── middleware/       # Error handler
│   ├── server.js        # App entry point
│   └── .env.example     # Environment variable template
└── frontend/
    └── src/
        ├── pages/       # SubjectsPage, TasksPage, NotesPage
        ├── services/    # Axios API calls (api.js)
        └── App.jsx      # Root component with routing
```

---

## 🔌 API Endpoints

### Subjects — `/api/subjects`

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/subjects`       | Get all subjects     |
| POST   | `/api/subjects`       | Create a subject     |
| GET    | `/api/subjects/:id`   | Get one subject      |
| PUT    | `/api/subjects/:id`   | Update a subject     |
| DELETE | `/api/subjects/:id`   | Delete a subject     |
| GET    | `/api/subjects/:id/tasks` | Get tasks for a subject |

### Tasks — `/api/tasks`

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | `/api/tasks`          | Get all tasks                      |
| GET    | `/api/tasks?status=pending` | Filter by status             |
| GET    | `/api/tasks?priority=high`  | Filter by priority           |
| POST   | `/api/tasks`          | Create a task                      |
| GET    | `/api/tasks/:id`      | Get one task                       |
| PUT    | `/api/tasks/:id`      | Update a task                      |
| DELETE | `/api/tasks/:id`      | Delete a task                      |

### Notes — `/api/notes`

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | `/api/notes`          | Get all notes        |
| POST   | `/api/notes`          | Create a note        |
| GET    | `/api/notes/:id`      | Get one note         |
| PUT    | `/api/notes/:id`      | Update a note        |
| DELETE | `/api/notes/:id`      | Delete a note        |

### Example Request — Create a Task

```http
POST /api/tasks
Content-Type: application/json

{
  "title": "REST API Assignment",
  "description": "Complete ICA-03 project",
  "subject": "64f1a2b3c4d5e6f7a8b9c0d1",
  "deadline": "2025-07-15",
  "priority": "high",
  "status": "in-progress"
}
```

### Example Response

```json
{
  "success": true,
  "data": {
    "_id": "64f1a2b3c4d5e6f7a8b9c0d2",
    "title": "REST API Assignment",
    "subject": { "_id": "...", "name": "Web Services", "code": "IT2234" },
    "deadline": "2025-07-15T00:00:00.000Z",
    "priority": "high",
    "status": "in-progress",
    "createdAt": "2025-06-01T10:00:00.000Z"
  }
}
```

---

## ⚙️ Setup Instructions

### Prerequisites

- Node.js v18+ installed
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) account

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/smart-study-hub.git
cd smart-study-hub
```

### 2. Set up the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and add your MongoDB Atlas connection string:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/smart-study-hub
```

### 3. Run the backend

```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### 4. Set up and run the frontend (optional)

```bash
cd ../frontend
npm install
npm run dev
```

The React app will be available at `http://localhost:3000`

---

## 🚀 How to Run the Project

1. Start the backend: `cd backend && npm run dev`
2. Start the frontend: `cd frontend && npm run dev`
3. Open `http://localhost:3000` in your browser
4. Use Postman to test the API at `http://localhost:5000/api`

---

## 👤 Author

s.safrath ahamed 
2022/ict/66 
IT2234 – Web Services and Technology  

