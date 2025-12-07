import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { readDB, create, update, remove, getNextId, findById } from '../database/db.js';

const router = express.Router();

// Get all exams
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const exams = db.exams.map(exam => {
      const classItem = db.classes.find(c => c.id === exam.class_id);
      return { ...exam, class: classItem };
    });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get exam by ID
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const exam = findById('exams', req.params.id);
    if (!exam) {
      return res.status(404).json({ error: 'Exam not found' });
    }
    res.json(exam);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create exam
router.post('/', authenticateToken, requireRole('admin', 'teacher'), (req, res) => {
  try {
    const { class_id, exam_name, date, description } = req.body;
    
    const newExam = {
      id: getNextId('exams'),
      class_id,
      exam_name,
      date,
      description: description || '',
      created_at: new Date().toISOString()
    };

    create('exams', newExam);
    res.status(201).json(newExam);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update exam
router.put('/:id', authenticateToken, requireRole('admin', 'teacher'), (req, res) => {
  try {
    const updated = update('exams', req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Exam not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete exam
router.delete('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const deleted = remove('exams', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Exam not found' });
    }
    res.json({ message: 'Exam deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

