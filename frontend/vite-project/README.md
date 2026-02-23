# Full Stack Task Manager

## 🚀 Project Overview
A full-stack task management application built using Node.js, Express, MongoDB, and React (Vite).  
Users can register, login, and manage personal tasks securely.

---

## 🔐 Features
- User Registration & Login
- JWT Authentication
- Protected Routes
- Create Task
- View Tasks
- Update Task (Toggle Complete)
- Delete Task
- Responsive UI
- Loading Spinner
- Success & Error Alerts

---

## 🛠 Tech Stack

Frontend:
- React (Vite)
- Axios
- React Router DOM

Backend:
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- JWT
- bcryptjs

---

## 📂 Project Structure

backend/
- controllers/
- routes/
- models/
- middleware/
- config/

frontend/
- pages/
- components/
- api/

---

## 🗄 Database Schema

User:
- name
- email
- password (hashed)

Task:
- title
- description
- completed
- user (reference to User)

---

## 🔌 API Endpoints

POST /api/auth/register  
POST /api/auth/login  
GET /api/tasks  
POST /api/tasks  
PUT /api/tasks/:id  
DELETE /api/tasks/:id  

---

## ⚙️ Setup Instructions

1. Clone repository
2. Install backend dependencies:
   cd backend
   npm install
3. Create .env file with:
   MONGO_URI=
   JWT_SECRET=
4. Start backend:
   node server.js
5. Install frontend dependencies:
   cd frontend
   npm install
6. Start frontend:
   npm run dev

---

## 🤖 AI Tool Usage

ChatGPT was used for:
- Backend architecture planning
- Debugging API errors
- Improving UI styling
- Writing documentation

---

## 📌 Author
Nishanth Rishu Jha