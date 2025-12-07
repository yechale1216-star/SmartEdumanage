import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { readDB } from '../database/db.js';

const router = express.Router();

// Get dashboard data based on role
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const user = db.users.find(u => u.id === req.user.id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let dashboardData = {};

    if (user.role === 'admin') {
      // Admin dashboard
      const totalStudents = db.students.length;
      const totalTeachers = db.teachers.length;
      const totalClasses = db.classes.length;
      
      // Calculate revenue (paid fees)
      const totalRevenue = db.fees
        .filter(f => f.status === 'paid')
        .reduce((sum, f) => sum + (f.amount || 0), 0);
      
      // Recent attendance stats
      const today = new Date().toISOString().split('T')[0];
      const todayAttendance = db.attendance.filter(a => a.date === today);
      const presentCount = todayAttendance.filter(a => a.status === 'present').length;
      const attendanceRate = todayAttendance.length > 0 
        ? (presentCount / todayAttendance.length) * 100 
        : 0;

      dashboardData = {
        stats: {
          totalStudents,
          totalTeachers,
          totalClasses,
          totalRevenue
        },
        attendanceRate: Math.round(attendanceRate),
        recentActivity: []
      };

    } else if (user.role === 'teacher') {
      // Teacher dashboard
      const teacher = db.teachers.find(t => t.user_id === user.id);
      if (teacher) {
        const classes = db.classes.filter(c => c.teacher_id === teacher.id);
        const courses = db.courses.filter(c => c.teacher_id === teacher.id);
        
        const today = new Date().toISOString().split('T')[0];
        const todayClasses = classes.length; // Simplified
        
        dashboardData = {
          todayClasses,
          totalClasses: classes.length,
          totalCourses: courses.length,
          tasks: []
        };
      }

    } else if (user.role === 'student') {
      // Student dashboard
      const student = db.students.find(s => s.user_id === user.id);
      if (student) {
        const studentClass = db.classes.find(c => c.id === student.class_id);
        const courses = db.courses.filter(c => c.class_id === student.class_id);
        const grades = db.grades.filter(g => g.student_id === student.id);
        const attendance = db.attendance.filter(a => a.student_id === student.id);
        
        const presentCount = attendance.filter(a => a.status === 'present').length;
        const attendanceRate = attendance.length > 0 
          ? (presentCount / attendance.length) * 100 
          : 0;

        dashboardData = {
          class: studentClass,
          courses: courses.length,
          attendanceRate: Math.round(attendanceRate),
          recentGrades: grades.slice(-5)
        };
      }

    } else if (user.role === 'parent') {
      // Parent dashboard
      const children = db.students.filter(s => s.parent_id === user.id);
      
      const childrenData = children.map(child => {
        const childUser = db.users.find(u => u.id === child.user_id);
        const childClass = db.classes.find(c => c.id === child.class_id);
        const attendance = db.attendance.filter(a => a.student_id === child.id);
        const grades = db.grades.filter(g => g.student_id === child.id);
        
        return {
          ...child,
          user: childUser,
          class: childClass,
          attendanceCount: attendance.length,
          gradesCount: grades.length
        };
      });

      dashboardData = {
        children: childrenData
      };
    }

    res.json(dashboardData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

