import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Modal from '../../components/Modal';

export default function ExamsGrades() {
  const [exams, setExams] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedExam, setSelectedExam] = useState(null);
  const [grades, setGrades] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ class_id: '', exam_name: '', date: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [examsRes, classesRes] = await Promise.all([
        api.getExams(),
        api.getClasses()
      ]);
      setExams(examsRes.data);
      setClasses(classesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleCreateExam = async (e) => {
    e.preventDefault();
    try {
      await api.createExam(formData);
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error creating exam:', error);
    }
  };

  const handleViewGrades = async (examId) => {
    try {
      const response = await api.getExamGrades(examId);
      setGrades(response.data);
      setSelectedExam(examId);
    } catch (error) {
      console.error('Error fetching grades:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Exams & Grades</h1>
          <p className="text-gray-600 mt-1">Manage exams and student grades</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Create Exam
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Exams</h2>
          <div className="space-y-3">
            {exams.map((exam) => (
              <div
                key={exam.id}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => handleViewGrades(exam.id)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-medium text-gray-900">{exam.exam_name}</h3>
                    <p className="text-sm text-gray-500">{exam.class?.name} - {new Date(exam.date).toLocaleDateString()}</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800">View Grades</button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {selectedExam && (
          <Card>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Grades</h2>
            <Table headers={['Student', 'Course', 'Marks', 'Max Marks']}>
              {grades.map((grade) => (
                <tr key={grade.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {grade.student?.user?.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {grade.course?.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {grade.marks}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {grade.max_marks}
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Exam">
        <form onSubmit={handleCreateExam} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Exam Name</label>
            <input
              type="text"
              value={formData.exam_name}
              onChange={(e) => setFormData({ ...formData, exam_name: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
            <select
              value={formData.class_id}
              onChange={(e) => setFormData({ ...formData, class_id: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Class</option>
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} - {cls.section}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Create
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

