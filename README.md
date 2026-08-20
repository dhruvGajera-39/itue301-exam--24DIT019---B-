# Library Book Management System

A clean and simple Library Book Management System built using the MERN stack (MongoDB, Express, React, Node.js) for the ITUE301 Advanced Web Development Frameworks practical examination.

This project is kept beginner-friendly, clean, and simple for the practical exam and viva.

## Project Structure

```text
library-book-management/
├── backend/                # Node.js + Express.js Server
│   ├── models/            # Mongoose Schemas (Book, Member, Borrowing)
│   ├── .env               # Local Environment Configuration (Not tracked by Git)
│   └── server.js          # Main entry point for the backend
├── frontend/               # React + Vite Frontend App
├── .env.example            # Template for backend environment variables
├── .gitignore              # Files to ignore in Git repository
└── README.md               # Project documentation
```

## Setup Instructions

### 1. Database Setup
Ensure that MongoDB is running locally on your machine (usually on `mongodb://localhost:27017`).

### 2. Backend Setup
1. Open a terminal and navigate to the backend:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` from the root directory into the `backend/` folder and name it `.env`:
   ```bash
   # In backend/ folder
   MONGODB_URI=mongodb://localhost:27017/library_db
   PORT=5000
   ```
4. Run the backend:
   * **Development mode (reloads automatically on change)**:
     ```bash
     npm run dev
     ```
   * **Normal mode**:
     ```bash
     npm start
     ```

### 3. Frontend Setup
1. Open another terminal and navigate to the frontend:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the frontend development server:
   ```bash
   npm run dev
   ```

---
*Created for the ITUE301 Advanced Web Development Frameworks Practical Examination.*
