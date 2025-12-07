import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import AdminDashboard from './pages/admin/Dashboard';
import StudentManagement from './pages/admin/StudentManagement';
import TeacherManagement from './pages/admin/TeacherManagement';
import ClassManagement from './pages/admin/ClassManagement';
import AttendanceModule from './pages/admin/AttendanceModule';
import ExamsGrades from './pages/admin/ExamsGrades';
import FeesModule from './pages/admin/FeesModule';
import Announcements from './pages/admin/Announcements';
import TeacherDashboard from './pages/teacher/Dashboard';
import TeacherAttendance from './pages/teacher/Attendance';
import TeacherGrades from './pages/teacher/Grades';
import TeacherAssignments from './pages/teacher/Assignments';
import TeacherMessages from './pages/teacher/Messages';
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/Profile';
import StudentTimetable from './pages/student/Timetable';
import StudentMessages from './pages/student/Messages';
import StudentResults from './pages/student/Results';
import ParentDashboard from './pages/parent/Dashboard';
import ParentProgress from './pages/parent/Progress';
import ParentAttendance from './pages/parent/Attendance';
import ParentMessages from './pages/parent/Messages';
import ParentFees from './pages/parent/Fees';
import Layout from './components/Layout';

function PrivateRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}/dashboard`} />;
  }

  return <Layout>{children}</Layout>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      
      <Route path="/admin/dashboard" element={<PrivateRoute allowedRoles={['admin']}><AdminDashboard /></PrivateRoute>} />
      <Route path="/admin/students" element={<PrivateRoute allowedRoles={['admin']}><StudentManagement /></PrivateRoute>} />
      <Route path="/admin/teachers" element={<PrivateRoute allowedRoles={['admin']}><TeacherManagement /></PrivateRoute>} />
      <Route path="/admin/classes" element={<PrivateRoute allowedRoles={['admin']}><ClassManagement /></PrivateRoute>} />
      <Route path="/admin/attendance" element={<PrivateRoute allowedRoles={['admin']}><AttendanceModule /></PrivateRoute>} />
      <Route path="/admin/exams" element={<PrivateRoute allowedRoles={['admin']}><ExamsGrades /></PrivateRoute>} />
      <Route path="/admin/fees" element={<PrivateRoute allowedRoles={['admin']}><FeesModule /></PrivateRoute>} />
      <Route path="/admin/announcements" element={<PrivateRoute allowedRoles={['admin']}><Announcements /></PrivateRoute>} />
      
      <Route path="/teacher/dashboard" element={<PrivateRoute allowedRoles={['teacher']}><TeacherDashboard /></PrivateRoute>} />
      <Route path="/teacher/attendance" element={<PrivateRoute allowedRoles={['teacher']}><TeacherAttendance /></PrivateRoute>} />
      <Route path="/teacher/grades" element={<PrivateRoute allowedRoles={['teacher']}><TeacherGrades /></PrivateRoute>} />
      <Route path="/teacher/assignments" element={<PrivateRoute allowedRoles={['teacher']}><TeacherAssignments /></PrivateRoute>} />
      <Route path="/teacher/messages" element={<PrivateRoute allowedRoles={['teacher']}><TeacherMessages /></PrivateRoute>} />
      
      <Route path="/student/dashboard" element={<PrivateRoute allowedRoles={['student']}><StudentDashboard /></PrivateRoute>} />
      <Route path="/student/profile" element={<PrivateRoute allowedRoles={['student']}><StudentProfile /></PrivateRoute>} />
      <Route path="/student/timetable" element={<PrivateRoute allowedRoles={['student']}><StudentTimetable /></PrivateRoute>} />
      <Route path="/student/messages" element={<PrivateRoute allowedRoles={['student']}><StudentMessages /></PrivateRoute>} />
      <Route path="/student/results" element={<PrivateRoute allowedRoles={['student']}><StudentResults /></PrivateRoute>} />
      
      <Route path="/parent/dashboard" element={<PrivateRoute allowedRoles={['parent']}><ParentDashboard /></PrivateRoute>} />
      <Route path="/parent/progress" element={<PrivateRoute allowedRoles={['parent']}><ParentProgress /></PrivateRoute>} />
      <Route path="/parent/attendance" element={<PrivateRoute allowedRoles={['parent']}><ParentAttendance /></PrivateRoute>} />
      <Route path="/parent/messages" element={<PrivateRoute allowedRoles={['parent']}><ParentMessages /></PrivateRoute>} />
      <Route path="/parent/fees" element={<PrivateRoute allowedRoles={['parent']}><ParentFees /></PrivateRoute>} />
      
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

