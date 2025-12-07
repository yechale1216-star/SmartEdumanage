import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { readDB, create, update, getNextId } from '../database/db.js';

const router = express.Router();

// Get all fees
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const fees = db.fees.map(fee => {
      const student = db.students.find(s => s.id === fee.student_id);
      const user = student ? db.users.find(u => u.id === student.user_id) : null;
      return { ...fee, student: student ? { ...student, user } : null };
    });
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get fees for a student
router.get('/student/:id', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const fees = db.fees.filter(f => f.student_id === parseInt(req.params.id));
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create fee invoice
router.post('/', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const { student_id, amount, due_date, description } = req.body;
    
    const newFee = {
      id: getNextId('fees'),
      student_id,
      amount,
      status: 'pending',
      due_date,
      description: description || '',
      paid_date: null,
      created_at: new Date().toISOString()
    };

    create('fees', newFee);
    res.status(201).json(newFee);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update fee (mark as paid)
router.put('/:id', authenticateToken, (req, res) => {
  try {
    const { status, paid_date } = req.body;
    const updates = {};
    if (status) updates.status = status;
    if (paid_date) updates.paid_date = paid_date;
    if (status === 'paid' && !paid_date) updates.paid_date = new Date().toISOString();

    const updated = update('fees', req.params.id, updates);
    if (!updated) {
      return res.status(404).json({ error: 'Fee not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

