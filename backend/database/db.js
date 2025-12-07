import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'data.json');

// Initialize database with default data
export function initializeDatabase() {
  if (!fs.existsSync(DB_PATH)) {
    const defaultData = {
      users: [],
      students: [],
      teachers: [],
      classes: [],
      courses: [],
      attendance: [],
      exams: [],
      grades: [],
      fees: [],
      messages: [],
      announcements: []
    };

    // Create default admin user
    const adminPassword = bcrypt.hashSync('admin123', 10);
    defaultData.users.push({
      id: 1,
      name: 'Admin User',
      email: 'admin@school.com',
      password_hash: adminPassword,
      role: 'admin',
      profile_image: null,
      created_at: new Date().toISOString()
    });

    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2));
    console.log('Database initialized with default admin (admin@school.com / admin123)');
  }
}

// Read database
export function readDB() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return null;
  }
}

// Write to database
export function writeDB(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing database:', error);
    return false;
  }
}

// Helper functions
export function getNextId(collection) {
  const db = readDB();
  if (!db || !db[collection] || db[collection].length === 0) {
    return 1;
  }
  return Math.max(...db[collection].map(item => item.id || 0)) + 1;
}

export function findById(collection, id) {
  const db = readDB();
  if (!db || !db[collection]) return null;
  return db[collection].find(item => item.id === parseInt(id));
}

export function findAll(collection) {
  const db = readDB();
  if (!db || !db[collection]) return [];
  return db[collection];
}

export function create(collection, item) {
  const db = readDB();
  if (!db) return null;
  if (!db[collection]) db[collection] = [];
  db[collection].push(item);
  writeDB(db);
  return item;
}

export function update(collection, id, updates) {
  const db = readDB();
  if (!db || !db[collection]) return null;
  const index = db[collection].findIndex(item => item.id === parseInt(id));
  if (index === -1) return null;
  db[collection][index] = { ...db[collection][index], ...updates };
  writeDB(db);
  return db[collection][index];
}

export function remove(collection, id) {
  const db = readDB();
  if (!db || !db[collection]) return false;
  const index = db[collection].findIndex(item => item.id === parseInt(id));
  if (index === -1) return false;
  db[collection].splice(index, 1);
  writeDB(db);
  return true;
}

