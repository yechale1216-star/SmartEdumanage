import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { readDB, create, update, remove, getNextId, findById } from '../database/db.js';

const router = express.Router();

// Get all classes
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const classes = db.classes.map(cls => {
      const teacher = db.teachers.find(t => t.id === cls.teacher_id);
      const teacherUser = teacher ? db.users.find(u => u.id === teacher.user_id) : null;
      return { ...cls, teacher: teacher ? { ...teacher, user: teacherUser } : null };
    });
    res.json(classes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get class by ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const classItem = findById('classes', req.params.id);
    if (!classItem) {
      return res.status(404).json({ error: 'Class not found' });
    }
    const students = db.students.filter(s => s.class_id === classItem.id);
    const teacher = db.teachers.find(t => t.id === classItem.teacher_id);
    res.json({ ...classItem, students, teacher });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create class
router.post('/', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { name, section, teacher_id } = req.body;
    
    const newClass = {
      id: getNextId('classes'),
      name,
      section,
      teacher_id,
      created_at: new Date().toISOString()
    };

    create('classes', newClass);
    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update class
router.put('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const updated = update('classes', req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete class
router.delete('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const deleted = remove('classes', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Class not found' });
    }
    res.json({ message: 'Class deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

