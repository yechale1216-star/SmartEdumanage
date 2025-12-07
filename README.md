# Modern School Management System

A comprehensive school management system with role-based access for Admin, Teacher, Student, and Parent users.

## Features

### Core Modules
- ✅ Authentication (Login/Signup/Forgot Password)
- ✅ Role-based Dashboards
- ✅ Student Management
- ✅ Teacher Management
- ✅ Class & Course Management
- ✅ Attendance System
- ✅ Exams & Results
- ✅ Fees Management
- ✅ Announcements
- ✅ Messaging Center

### User Roles

#### Admin
- Dashboard with statistics and charts
- Manage students, teachers, and classes
- Mark attendance
- Create exams and enter grades
- Manage fees and invoices
- Create announcements

#### Teacher
- View assigned classes and courses
- Mark student attendance
- Enter grades
- Manage assignments
- Message students and parents

#### Student
- View dashboard with attendance and grades
- View profile and timetable
- Check exam results
- Message teachers

#### Parent
- View children's progress
- Monitor attendance
- View fee invoices
- Message teachers

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Recharts (for charts)
- Axios (for API calls)
- Vite (build tool)

### Backend
- Node.js
- Express.js
- JWT Authentication
- JSON-based database (can be migrated to PostgreSQL/SQLite)

## Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Setup

1. **Install dependencies for all projects:**
```bash
npm run install:all
```

Or manually:
```bash
# Root
npm install

# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

2. **Start the backend server:**
```bash
npm run dev:backend
# or
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

3. **Start the frontend development server:**
```bash
npm run dev:frontend
# or
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## Default Credentials

**Admin Account:**
- Email: `admin@school.com`
- Password: `admin123`

## Project Structure

```
school-management-system/
├── backend/
│   ├── database/
│   │   ├── db.js          # Database operations
│   │   └── data.json      # JSON database (auto-created)
│   ├── middleware/
│   │   └── auth.js        # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js
│   │   ├── students.js
│   │   ├── teachers.js
│   │   ├── classes.js
│   │   ├── courses.js
│   │   ├── attendance.js
│   │   ├── exams.js
│   │   ├── grades.js
│   │   ├── fees.js
│   │   ├── messages.js
│   │   ├── announcements.js
│   │   └── dashboard.js
│   └── server.js          # Express server
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── context/        # React context (Auth)
│   │   ├── pages/          # Page components
│   │   ├── utils/          # API utilities
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/signup` - Signup
- `POST /api/auth/forgot-password` - Forgot password

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Teachers
- `GET /api/teachers` - Get all teachers
- `POST /api/teachers` - Create teacher
- `PUT /api/teachers/:id` - Update teacher

### Classes
- `GET /api/classes` - Get all classes
- `POST /api/classes` - Create class

### Attendance
- `POST /api/attendance/mark` - Mark attendance
- `GET /api/attendance/student/:id` - Get student attendance
- `GET /api/attendance/class/:classId` - Get class attendance

### Exams & Grades
- `GET /api/exams` - Get all exams
- `POST /api/exams` - Create exam
- `GET /api/grades/student/:id` - Get student grades
- `POST /api/grades` - Create/update grade

### Fees
- `GET /api/fees` - Get all fees
- `GET /api/fees/student/:id` - Get student fees
- `POST /api/fees` - Create fee invoice
- `PUT /api/fees/:id` - Update fee status

### Messages
- `GET /api/messages/:userId` - Get user messages
- `POST /api/messages` - Send message

### Dashboard
- `GET /api/dashboard` - Get role-based dashboard data

## Deployment

### Frontend (Vercel)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
cd frontend
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Backend (Render/Supabase)

#### Option 1: Render
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set build command: `cd backend && npm install`
4. Set start command: `cd backend && npm start`
5. Add environment variable: `JWT_SECRET=your-secret-key`

#### Option 2: Supabase
1. Create a Supabase project
2. Set up PostgreSQL database
3. Migrate the JSON schema to PostgreSQL
4. Update database connection in `backend/database/db.js`

## Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
```

## Responsive Design

The application is fully responsive and mobile-friendly:
- Sidebar collapses on mobile devices
- Tables scroll horizontally on small screens
- Cards stack vertically on mobile
- Touch-friendly buttons and inputs

## Future Enhancements

- [ ] File upload for student photos
- [ ] Email notifications
- [ ] Real-time messaging with WebSockets
- [ ] Calendar integration
- [ ] Report card PDF generation
- [ ] Advanced analytics and reporting
- [ ] Multi-language support
- [ ] Dark mode

## License

MIT

## Support

For issues and questions, please open an issue on the repository.
