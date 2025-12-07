# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Step-by-Step Setup

### 1. Install Dependencies

Open a terminal in the project root and run:

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Go back to root
cd ..
```

Or use the convenience script:
```bash
npm run install:all
```

### 2. Start the Backend Server

Open a terminal and run:

```bash
cd backend
npm run dev
```

The backend will start on **http://localhost:5000**

You should see:
```
Server running on port 5000
Database initialized with default admin (admin@school.com / admin123)
```

### 3. Start the Frontend Development Server

Open a **new terminal** (keep backend running) and run:

```bash
cd frontend
npm run dev
```

The frontend will start on **http://localhost:3000**

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 4. Open in Browser

1. Open your browser
2. Navigate to: **http://localhost:3000**
3. You'll see the login page

### 5. Login

Use the default admin credentials:
- **Email:** `admin@school.com`
- **Password:** `admin123`

After login, you'll be redirected to the Admin Dashboard.

## Preview Different User Roles

### Create New Users

1. Click **Logout** from the sidebar
2. Click **Sign up** on the login page
3. Create accounts with different roles:
   - **Teacher** - Can mark attendance, enter grades
   - **Student** - Can view grades, timetable, messages
   - **Parent** - Can view children's progress and fees

### Test Admin Features

As admin, you can:
- View dashboard with statistics
- Manage students and teachers
- Create classes and courses
- Mark attendance
- Create exams and enter grades
- Manage fees
- Create announcements

## Troubleshooting

### Backend not starting?
- Make sure port 5000 is not in use
- Check if Node.js is installed: `node --version`
- Try: `cd backend && npm install` again

### Frontend not starting?
- Make sure port 3000 is not in use
- Check if backend is running on port 5000
- Try: `cd frontend && npm install` again

### CORS errors?
- Make sure backend is running before starting frontend
- Check that backend is on port 5000

### Can't login?
- Make sure backend is running
- Check browser console for errors
- Verify the backend database was initialized (check `backend/database/data.json` exists)

## Development Commands

### Backend
```bash
cd backend
npm run dev    # Start with auto-reload
npm start      # Start production mode
```

### Frontend
```bash
cd frontend
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

## Project Structure

```
school-management-system/
├── backend/          # Node.js + Express API
│   └── server.js     # Main server file
├── frontend/         # React + Vite app
│   └── src/
│       └── App.jsx   # Main React component
└── README.md         # Full documentation
```

## Next Steps

1. **Explore the Admin Dashboard** - See statistics and charts
2. **Add Students** - Go to Students → Add Student
3. **Create Classes** - Go to Classes → Add Class
4. **Mark Attendance** - Go to Attendance → Select class and date
5. **Create Exams** - Go to Exams & Grades → Create Exam
6. **Test Messaging** - Create a teacher account and send messages

## Need Help?

- Check the main README.md for detailed documentation
- Review API endpoints in README.md
- Check browser console for errors
- Verify both servers are running

Happy coding! 🚀



