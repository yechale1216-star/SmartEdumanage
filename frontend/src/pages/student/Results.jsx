import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import Card from '../../components/Card';
import Table from '../../components/Table';
import { useAuth } from '../../context/AuthContext';

export default function StudentResults() {
  const { user } = useAuth();
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    try {
      const students = await api.getStudents();
      const student = students.data.find(s => s.user_id === user.id);
      if (student) {
        const response = await api.getStudentGrades(student.id);
        setGrades(response.data);
      }
    } catch (error) {
      console.error('Error fetching grades:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Exam Results</h1>
        <p className="text-gray-600 mt-1">View your exam grades and performance</p>
      </div>

      <Card>
        <Table headers={['Exam', 'Course', 'Marks', 'Max Marks', 'Percentage', 'Grade']}>
          {grades.map((grade) => {
            const percentage = Math.round((grade.marks / grade.max_marks) * 100);
            const getGrade = (pct) => {
              if (pct >= 90) return 'A+';
              if (pct >= 80) return 'A';
              if (pct >= 70) return 'B';
              if (pct >= 60) return 'C';
              if (pct >= 50) return 'D';
              return 'F';
            };

            return (
              <tr key={grade.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {grade.exam?.exam_name || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {grade.course?.name || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {grade.marks}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {grade.max_marks}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {percentage}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full font-medium ${
                    percentage >= 80 ? 'bg-green-100 text-green-800' :
                    percentage >= 60 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {getGrade(percentage)}
                  </span>
                </td>
              </tr>
            );
          })}
        </Table>
      </Card>
    </div>
  );
}



