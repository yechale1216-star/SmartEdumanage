import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import Card from '../../components/Card';
import { useAuth } from '../../context/AuthContext';

export default function ParentProgress() {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState(null);
  const [grades, setGrades] = useState([]);

  useEffect(() => {
    fetchChildren();
  }, []);

  useEffect(() => {
    if (selectedChild) {
      fetchGrades();
    }
  }, [selectedChild]);

  const fetchChildren = async () => {
    try {
      const students = await api.getStudents();
      const myChildren = students.data.filter(s => s.parent_id === user.id);
      setChildren(myChildren);
      if (myChildren.length > 0) {
        setSelectedChild(myChildren[0].id);
      }
    } catch (error) {
      console.error('Error fetching children:', error);
    }
  };

  const fetchGrades = async () => {
    try {
      const response = await api.getStudentGrades(selectedChild);
      setGrades(response.data);
    } catch (error) {
      console.error('Error fetching grades:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Progress Reports</h1>
        <p className="text-gray-600 mt-1">View your children's academic progress</p>
      </div>

      {children.length > 0 && (
        <Card>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Child</label>
            <select
              value={selectedChild}
              onChange={(e) => setSelectedChild(e.target.value)}
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              {children.map((child) => (
                <option key={child.id} value={child.id}>
                  {child.user?.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            {grades.map((grade) => {
              const percentage = Math.round((grade.marks / grade.max_marks) * 100);
              return (
                <div key={grade.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-semibold text-gray-900">{grade.course?.name || 'Course'}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    percentage >= 80 ? 'bg-green-100 text-green-800' :
                    percentage >= 60 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {percentage}%
                  </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {grade.exam?.exam_name || 'Exam'}: {grade.marks}/{grade.max_marks}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}



