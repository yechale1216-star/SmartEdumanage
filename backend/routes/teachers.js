import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { readDB, create, update, remove, getNextId, findById } from '../database/db.js';

const router = express.Router();

// Get all teachers
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const teachers = db.teachers.map(teacher => {
      const user = db.users.find(u => u.id === teacher.user_id);
      return { ...teacher, user };
    });
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get teacher by ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const teacher = findById('teachers', req.params.id);
    if (!teacher) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    const user = db.users.find(u => u.id === teacher.user_id);
    res.json({ ...teacher, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create teacher
router.post('/', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { user_id, subjects, qualification } = req.body;
    
    const newTeacher = {
      id: getNextId('teachers'),
      user_id,
      subjects: subjects || [],
      qualification: qualification || '',
      created_at: new Date().toISOString()
    };

    create('teachers', newTeacher);
    res.status(201).json(newTeacher);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update teacher
router.put('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const updated = update('teachers', req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete teacher
router.delete('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const deleted = remove('teachers', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Teacher not found' });
    }
    res.json({ message: 'Teacher deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

