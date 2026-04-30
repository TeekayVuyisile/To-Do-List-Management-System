# TodoApp - Full Stack Task Management System

A robust, modern task management application built with the PERN stack (PostgreSQL, Express, React, Node.js). This application features secure user authentication, real-time state synchronization, and hierarchical task management.

## 🚀 Features

- **User Authentication:** Secure registration and login using JWT (JSON Web Tokens) and bcrypt password hashing.
- **Hierarchical Structure:** Organize tasks into Todo Lists for better project management.
- **Real-time Updates:** Seamless UI updates without page refreshes thanks to React Context and optimized state management.
- **Smart Validation:** 
  - Cross-entity deadline validation (Task deadlines cannot exceed Todo List deadlines).
  - Secure input handling on both Frontend and Backend.
- **Responsive Design:** Fully responsive UI built with Bootstrap 5, optimized for mobile and desktop.
- **Automated Tracking:** Tasks are automatically marked as "Failed" if they pass their deadline without being completed (supported by PostgreSQL triggers).

## 🛠️ Tech Stack

- **Frontend:** React 18, React Router 6, Axios, Bootstrap 5.
- **Backend:** Node.js, Express, PostgreSQL.
- **Security:** JWT, Helmet, CORS, Express Rate Limit, bcryptjs.
- **Database:** PostgreSQL with raw SQL queries optimized for performance.

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [PostgreSQL](https://www.postgresql.org/) (v14 or higher)
- npm or yarn

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd todo-app
```

### 2. Database Setup
1. Create a new PostgreSQL database named `todo_app`.
2. Run the initialization script provided in `backend/schema.sql`:
   ```bash
   psql -d todo_app -f backend/schema.sql
   ```

### 3. Backend Configuration
Navigate to the `backend` directory and install dependencies:
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder (refer to `.env.example`):
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_app
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
PORT=5000
```

### 4. Frontend Configuration
Navigate to the `frontend` directory and install dependencies:
```bash
cd ../frontend
npm install
```

## 🏃‍♂️ Running the Application

You can start both the frontend and backend simultaneously from the root directory:

```bash
# From the project root
npm run dev
```

- **Frontend:** [http://localhost:3000](http://localhost:3000)
- **Backend:** [http://localhost:5000](http://localhost:5000)

## 📂 Project Structure

```text
todo-app/
├── backend/
│   ├── config/         # Database and Auth configurations
│   ├── controllers/    # Request handlers (MVC - Controller)
│   ├── middleware/     # Auth, Error, and Validation middleware
│   ├── models/         # Database logic (MVC - Model)
│   ├── routes/         # API Route definitions
│   └── schema.sql      # Database schema and triggers
├── frontend/
│   ├── public/         # Static assets
│   └── src/
│       ├── components/ # Reusable UI components
│       ├── context/    # Global State (Auth & Todo)
│       ├── pages/      # Route-level components
│       ├── services/   # API abstraction (Axios)
│       └── styles/     # Global and component CSS
└── package.json        # Root scripts for orchestration
```

## 🛡️ Security Best Practices Implemented

- **Environment Separation:** All sensitive credentials (DB, JWT) are stored in `.env` files.
- **HTTP Headers:** Secured with `helmet` to prevent common web vulnerabilities.
- **Rate Limiting:** Protects the API against brute-force and DDoS attacks.
- **Password Safety:** No plain-text passwords; all are hashed using 12-round bcrypt salt.

## 📄 License

This project is licensed under the ISC License.
