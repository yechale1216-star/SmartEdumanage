import express from 'express';
import { authenticateToken, requireRole } from '../middleware/auth.js';
import { readDB, create, update, remove, getNextId } from '../database/db.js';

const router = express.Router();

// Get all announcements
router.get('/', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const announcements = db.announcements.map(announcement => {
      const sender = db.users.find(u => u.id === announcement.created_by);
      return { ...announcement, sender };
    });
    
    // Sort by date (newest first)
    announcements.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create announcement
router.post('/', authenticateToken, requireRole('admin', 'teacher'), (req, res) => {
  try {
    const { title, content, target_audience } = req.body; // target_audience: 'all', 'students', 'parents', 'teachers'
    
    const newAnnouncement = {
      id: getNextId('announcements'),
      title,
      content,
      target_audience: target_audience || 'all',
      created_by: req.user.id,
      created_at: new Date().toISOString()
    };

    create('announcements', newAnnouncement);
    res.status(201).json(newAnnouncement);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete announcement
router.delete('/:id', authenticateToken, requireRole('admin'), (req, res) => {
  try {
    const deleted = remove('announcements', req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Announcement not found' });
    }
    res.json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

