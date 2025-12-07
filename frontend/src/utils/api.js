import axios from 'axios';

const API_BASE = '/api';

export const api = {
  // Auth
  login: (email, password) => axios.post(`${API_BASE}/auth/login`, { email, password }),
  signup: (data) => axios.post(`${API_BASE}/auth/signup`, data),
  forgotPassword: (email) => axios.post(`${API_BASE}/auth/forgot-password`, { email }),

  // Students
  getStudents: () => axios.get(`${API_BASE}/students`),
  getStudent: (id) => axios.get(`${API_BASE}/students/${id}`),
  createStudent: (data) => axios.post(`${API_BASE}/students`, data),
  updateStudent: (id, data) => axios.put(`${API_BASE}/students/${id}`, data),
  deleteStudent: (id) => axios.delete(`${API_BASE}/students/${id}`),

  // Teachers
  getTeachers: () => axios.get(`${API_BASE}/teachers`),
  getTeacher: (id) => axios.get(`${API_BASE}/teachers/${id}`),
  createTeacher: (data) => axios.post(`${API_BASE}/teachers`, data),
  updateTeacher: (id, data) => axios.put(`${API_BASE}/teachers/${id}`, data),
  deleteTeacher: (id) => axios.delete(`${API_BASE}/teachers/${id}`),

  // Classes
  getClasses: () => axios.get(`${API_BASE}/classes`),
  getClass: (id) => axios.get(`${API_BASE}/classes/${id}`),
  createClass: (data) => axios.post(`${API_BASE}/classes`, data),
  updateClass: (id, data) => axios.put(`${API_BASE}/classes/${id}`, data),
  deleteClass: (id) => axios.delete(`${API_BASE}/classes/${id}`),

  // Courses
  getCourses: () => axios.get(`${API_BASE}/courses`),
  getCoursesByClass: (classId) => axios.get(`${API_BASE}/courses/class/${classId}`),
  createCourse: (data) => axios.post(`${API_BASE}/courses`, data),
  updateCourse: (id, data) => axios.put(`${API_BASE}/courses/${id}`, data),
  deleteCourse: (id) => axios.delete(`${API_BASE}/courses/${id}`),

  // Attendance
  markAttendance: (data) => axios.post(`${API_BASE}/attendance/mark`, data),
  getStudentAttendance: (id) => axios.get(`${API_BASE}/attendance/student/${id}`),
  getClassAttendance: (classId, date) => axios.get(`${API_BASE}/attendance/class/${classId}`, { params: { date } }),

  // Exams
  getExams: () => axios.get(`${API_BASE}/exams`),
  getExam: (id) => axios.get(`${API_BASE}/exams/${id}`),
  createExam: (data) => axios.post(`${API_BASE}/exams`, data),
  updateExam: (id, data) => axios.put(`${API_BASE}/exams/${id}`, data),
  deleteExam: (id) => axios.delete(`${API_BASE}/exams/${id}`),

  // Grades
  getStudentGrades: (id) => axios.get(`${API_BASE}/grades/student/${id}`),
  getExamGrades: (examId) => axios.get(`${API_BASE}/grades/exam/${examId}`),
  createGrade: (data) => axios.post(`${API_BASE}/grades`, data),

  // Fees
  getFees: () => axios.get(`${API_BASE}/fees`),
  getStudentFees: (id) => axios.get(`${API_BASE}/fees/student/${id}`),
  createFee: (data) => axios.post(`${API_BASE}/fees`, data),
  updateFee: (id, data) => axios.put(`${API_BASE}/fees/${id}`, data),

  // Messages
  getMessages: (userId) => axios.get(`${API_BASE}/messages/${userId}`),
  getConversation: (userId1, userId2) => axios.get(`${API_BASE}/messages/conversation/${userId1}/${userId2}`),
  sendMessage: (data) => axios.post(`${API_BASE}/messages`, data),

  // Announcements
  getAnnouncements: () => axios.get(`${API_BASE}/announcements`),
  createAnnouncement: (data) => axios.post(`${API_BASE}/announcements`, data),
  deleteAnnouncement: (id) => axios.delete(`${API_BASE}/announcements/${id}`),

  // Dashboard
  getDashboard: () => axios.get(`${API_BASE}/dashboard`),
};

