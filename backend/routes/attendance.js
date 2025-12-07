import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { readDB, create, getNextId } from '../database/db.js';

const router = express.Router();

// Mark attendance
router.post('/mark', authenticateToken, (req, res) => {
  try {
    const { student_id, date, status, period } = req.body;
    const db = readDB();

    // Check if attendance already exists for this student/date/period
    const existing = db.attendance.find(
      a => a.student_id === student_id && 
           a.date === date && 
           (period ? a.period === period : true)
    );

    if (existing) {
      // Update existing
      existing.status = status;
      const data = readDB();
      const index = data.attendance.findIndex(a => a.id === existing.id);
      data.attendance[index] = existing;
      require('fs').writeFileSync(require('path').join(__dirname, '../database/data.json'), JSON.stringify(data, null, 2));
      return res.json(existing);
    }

    const newAttendance = {
      id: getNextId('attendance'),
      student_id,
      date,
      status, // 'present', 'absent', 'late'
      period: period || null,
      marked_by: req.user.id,
      created_at: new Date().toISOString()
    };

    create('attendance', newAttendance);
    res.status(201).json(newAttendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance for a student
router.get('/student/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const attendance = db.attendance.filter(a => a.student_id === parseInt(req.params.id));
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get attendance for a class on a date
router.get('/class/:classId', authenticateToken, (req, res) => {
  try {
    const { date } = req.query;
    const db = readDB();
    const students = db.students.filter(s => s.class_id === parseInt(req.params.classId));
    const studentIds = students.map(s => s.id);
    let attendance = db.attendance.filter(a => studentIds.includes(a.student_id));
    
    if (date) {
      attendance = attendance.filter(a => a.date === date);
    }

    const attendanceWithStudents = attendance.map(a => {
      const student = students.find(s => s.id === a.student_id);
      const user = db.users.find(u => u.id === student?.user_id);
      return { ...a, student: student ? { ...student, user } : null };
    });

    res.json(attendanceWithStudents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

