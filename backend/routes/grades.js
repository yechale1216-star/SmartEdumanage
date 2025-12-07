import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { readDB, create, update, getNextId } from '../database/db.js';

const router = express.Router();

// Get grades for a student
router.get('/student/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const grades = db.grades.filter(g => g.student_id === parseInt(req.params.id));
    
    const gradesWithDetails = grades.map(grade => {
      const exam = db.exams.find(e => e.id === grade.exam_id);
      const course = db.courses.find(c => c.id === grade.course_id);
      return { ...grade, exam, course };
    });

    res.json(gradesWithDetails);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get grades for an exam
router.get('/exam/:examId', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const grades = db.grades.filter(g => g.exam_id === parseInt(req.params.examId));
    
    const gradesWithDetails = grades.map(grade => {
      const student = db.students.find(s => s.id === grade.student_id);
      const user = student ? db.users.find(u => u.id === student.user_id) : null;
      const course = db.courses.find(c => c.id === grade.course_id);
      return { ...grade, student: student ? { ...student, user } : null, course };
    });

    res.json(gradesWithDetails);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create/Update grade
router.post('/', authenticateToken, (req, res) => {
  try {
    const { student_id, exam_id, course_id, marks, max_marks } = req.body;
    const db = readDB();

    // Check if grade already exists
    const existing = db.grades.find(
      g => g.student_id === student_id && 
           g.exam_id === exam_id && 
           g.course_id === course_id
    );

    if (existing) {
      // Update existing
      const updated = update('grades', existing.id, { marks, max_marks });
      return res.json(updated);
    }

    const newGrade = {
      id: getNextId('grades'),
      student_id,
      exam_id,
      course_id,
      marks,
      max_marks: max_marks || 100,
      created_at: new Date().toISOString()
    };

    create('grades', newGrade);
    res.status(201).json(newGrade);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

