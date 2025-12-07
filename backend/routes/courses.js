import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { readDB, create, update, remove, getNextId, findById } from '../database/db.js';

const router = express.Router();

// Get all courses
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const courses = db.courses.map(course => {
      const classItem = db.classes.find(c => c.id === course.class_id);
      const teacher = db.teachers.find(t => t.id === course.teacher_id);
      const teacherUser = teacher ? db.users.find(u => u.id === teacher.user_id) : null;
      return { ...course, class: classItem, teacher: teacher ? { ...teacher, user: teacherUser } : null };
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get courses by class
router.get('/class/:classId', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const courses = db.courses.filter(c => c.class_id === parseInt(req.params.classId));
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create course
router.post('/', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { class_id, teacher_id, name, description } = req.body;
    
    const newCourse = {
      id: getNextId('courses'),
      class_id,
      teacher_id,
      name,
      description: description || '',
      created_at: new Date().toISOString()
    };

    create('courses', newCourse);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update course
router.put('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const updated = update('courses', req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete course
router.delete('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const deleted = remove('courses', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

