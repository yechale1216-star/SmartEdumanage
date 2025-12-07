import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import Card from '../../components/Card';
import Table from '../../components/Table';

export default function TeacherGrades() {
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState(null);
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [examsRes, coursesRes] = await Promise.all([
        api.getExams(),
        api.getCourses()
      ]);
      setExams(examsRes.data);
      setCourses(coursesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSelectExam = async (examId) => {
    try {
      const response = await api.getExamGrades(examId);
      setGrades(response.data);
      setSelectedExam(examId);
      
      // Get students for this exam's class
      const exam = exams.find(e => e.id === examId);
      if (exam) {
        const classRes = await api.getClass(exam.class_id);
        setStudents(classRes.data.students || []);
      }
    } catch (error) {
      console.error('Error fetching grades:', error);
    }
  };

  const handleSaveGrade = async (studentId, courseId, marks, maxMarks) => {
    try {
      await api.createGrade({
        student_id: studentId,
        exam_id: selectedExam,
        course_id: courseId,
        marks: parseInt(marks),
        max_marks: parseInt(maxMarks) || 100
      });
      handleSelectExam(selectedExam);
    } catch (error) {
      console.error('Error saving grade:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Grade Entry</h1>
        <p className="text-gray-600 mt-1">Enter and manage student grades</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Exam</h2>
          <div className="space-y-2">
            {exams.map((exam) => (
              <button
                key={exam.id}
                onClick={() => handleSelectExam(exam.id)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  selectedExam === exam.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-gray-900">{exam.exam_name}</div>
                <div className="text-sm text-gray-500">{new Date(exam.date).toLocaleDateString()}</div>
              </button>
            ))}
          </div>
        </Card>

        {selectedExam && (
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Enter Grades</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                      {courses.map((course) => (
                        <th key={course.id} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                          {course.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students.map((student) => (
                      <tr key={student.id}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {student.user?.name}
                        </td>
                        {courses.map((course) => {
                          const grade = grades.find(
                            g => g.student_id === student.id && g.course_id === course.id
                          );
                          return (
                            <td key={course.id} className="px-4 py-3 whitespace-nowrap">
                              <div className="flex space-x-1">
                                <input
                                  type="number"
                                  defaultValue={grade?.marks || ''}
                                  placeholder="Marks"
                                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                                  onBlur={(e) => {
                                    if (e.target.value) {
                                      handleSaveGrade(student.id, course.id, e.target.value, 100);
                                    }
                                  }}
                                />
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}



