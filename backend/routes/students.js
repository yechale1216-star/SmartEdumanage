import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { readDB, create, update, remove, getNextId, findById } from '../database/db.js';

const router = express.Router();

// Get all students
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const students = db.students.map(student => {
      const user = db.users.find(u => u.id === student.user_id);
      return { ...student, user };
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get student by ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const student = findById('students', req.params.id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    const user = db.users.find(u => u.id === student.user_id);
    const studentClass = db.classes.find(c => c.id === student.class_id);
    res.json({ ...student, user, class: studentClass });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create student
router.post('/', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { user_id, class_id, parent_id, dob, address, enrollment_status } = req.body;
    const db = readDB();

    const newStudent = {
      id: getNextId('students'),
      user_id,
      class_id,
      parent_id,
      dob,
      address,
      enrollment_status: enrollment_status || 'active',
      created_at: new Date().toISOString()
    };

    create('students', newStudent);
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update student
router.put('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const updated = update('students', req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete student
router.delete('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const deleted = remove('students', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found' });
    }
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

