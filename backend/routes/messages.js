import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { readDB, create, getNextId } from '../database/db.js';

const router = express.Router();

// Get messages for a user
router.get('/:userId', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const userId = parseInt(req.params.userId);
    
    // Get messages where user is sender or receiver
    const messages = db.messages.filter(
      m => m.sender_id === userId || m.receiver_id === userId
    );

    // Add user details
    const messagesWithUsers = messages.map(msg => {
      const sender = db.users.find(u => u.id === msg.sender_id);
      const receiver = db.users.find(u => u.id === msg.receiver_id);
      return { ...msg, sender, receiver };
    });

    // Sort by timestamp
    messagesWithUsers.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    res.json(messagesWithUsers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get conversation between two users
router.get('/conversation/:userId1/:userId2', authenticateToken, (req, res) => {
  try {
    const db = readDB();
    const userId1 = parseInt(req.params.userId1);
    const userId2 = parseInt(req.params.userId2);
    
    const messages = db.messages.filter(
      m => (m.sender_id === userId1 && m.receiver_id === userId2) ||
           (m.sender_id === userId2 && m.receiver_id === userId1)
    );

    messages.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Send message
router.post('/', authenticateToken, (req, res) => {
  try {
    const { receiver_id, text } = req.body;
    
    const newMessage = {
      id: getNextId('messages'),
      sender_id: req.user.id,
      receiver_id,
      text,
      timestamp: new Date().toISOString(),
      read: false
    };

    create('messages', newMessage);
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

