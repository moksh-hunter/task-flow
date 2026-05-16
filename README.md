# TaskFlow - Task Management Web Application

TaskFlow is a full-stack task management web application built with React, Vite, Tailwind CSS, FastAPI, MongoDB, and JWT authentication. It provides a clean dashboard for creating, organizing, filtering, and completing personal tasks.

## Features

- User registration and login
- JWT-based authentication
- Protected dashboard routes
- Secure password hashing with bcrypt and Passlib
- Create, read, update, and delete tasks
- Mark tasks as completed or pending
- Task priority levels: low, medium, high
- Due dates
- Search and filter tasks
- Responsive dashboard with sidebar and navbar
- Dark mode
- Toast notifications
- Loading and empty states
- Optional WebSocket task update channel

## Tech Stack

**Frontend**

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Hot Toast
- Lucide React icons

**Backend**

- Python
- FastAPI
- Motor / PyMongo
- Pydantic
- JWT with python-jose
- bcrypt / Passlib

**Database**

- MongoDB
- MongoDB Atlas supported

## Project Structure

```text
project-root/
├── backend/
│   ├── app/
│   │   ├── controllers/
│   │   ├── core/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── utils/
│   │   └── main.py
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── router/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── README.md
└── requirements.txt
```

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- MongoDB Atlas account or local MongoDB server
- Git

## Environment Variables

Create a backend environment file:

```bash
cp backend/.env.example backend/.env
```

Backend `.env`:

```env
APP_NAME=Task Management API
ENVIRONMENT=development
API_PREFIX=/api/v1
BACKEND_CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

MONGODB_URI=mongodb://localhost:27017
MONGODB_DB_NAME=task_manager

JWT_SECRET_KEY=replace-with-a-secure-secret
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
```

Create a frontend environment file:

```bash
cp frontend/.env.example frontend/.env
```

Frontend `.env`:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_WS_BASE_URL=ws://localhost:8000/ws/tasks
```

## Backend Installation

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Windows PowerShell:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at:

```text
http://localhost:8000
```

API documentation:

```text
http://localhost:8000/docs
```

## Frontend Installation

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## API Overview

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Log in and receive JWT |
| GET | `/api/v1/auth/me` | Get current logged-in user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/tasks` | Get current user's tasks |
| POST | `/api/v1/tasks` | Create a task |
| PUT | `/api/v1/tasks/{task_id}` | Update a task |
| PATCH | `/api/v1/tasks/{task_id}/complete` | Mark task complete or pending |
| DELETE | `/api/v1/tasks/{task_id}` | Delete a task |

### WebSocket

```text
ws://localhost:8000/ws/tasks?token=<jwt_token>
```

## Deployment

### Frontend: Vercel

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Set the root directory to `frontend`.
4. Add environment variables:

```env
VITE_API_BASE_URL=https://your-render-backend.onrender.com/api/v1
VITE_WS_BASE_URL=wss://your-render-backend.onrender.com/ws/tasks
```

5. Deploy.

### Backend: Render

1. Create a new Render Web Service.
2. Connect your GitHub repository.
3. Set the root directory to `backend`.
4. Build command:

```bash
pip install -r requirements.txt
```

5. Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

6. Add backend environment variables from `backend/.env.example`.
7. Set `BACKEND_CORS_ORIGINS` to your deployed Vercel frontend URL.

### Database: MongoDB Atlas

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Add your IP address or Render outbound access to Network Access.
4. Copy the MongoDB connection string.
5. Set it as `MONGODB_URI` in Render.

## Screenshots

Login page:

![Login page](screenshots/login.png)

Dashboard overview:

![Dashboard overview](screenshots/dashboard-overview.png)

Task form and task list:

![Task form and task list](screenshots/dashboard-task-form.png)

## Future Enhancements

- Team workspaces
- Task assignment
- Comments and activity history
- Email notifications
- Drag-and-drop task ordering
- File attachments
- Refresh tokens with secure cookies
- Docker support
- Automated tests
- CI/CD pipeline

## Security Notes

- Do not commit `.env` files.
- Use a strong `JWT_SECRET_KEY` in production.
- Restrict CORS to trusted frontend domains.
- Keep MongoDB Atlas credentials private.
- Use HTTPS in deployed environments.

## Author

**Moksh Doshi**

Full-stack task management project built for portfolio, internship applications, and college submission.
