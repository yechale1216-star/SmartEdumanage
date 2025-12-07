import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import Card from '../../components/Card';
import { useAuth } from '../../context/AuthContext';

export default function StudentProfile() {
  const { user } = useAuth();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const students = await api.getStudents();
      const studentData = students.data.find(s => s.user_id === user.id);
      if (studentData) {
        const fullProfile = await api.getStudent(studentData.id);
        setStudent(fullProfile.data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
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
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-1">View and manage your profile information</p>
      </div>

      <Card>
        <div className="flex items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mr-6">
            <span className="text-4xl text-blue-600 font-semibold">
              {user?.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-600">{user?.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
            <p className="text-gray-900">
              {student?.dob ? new Date(student.dob).toLocaleDateString() : 'Not provided'}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
            <p className="text-gray-900">
              {student?.class?.name || 'Not assigned'}
            </p>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
            <p className="text-gray-900">{student?.address || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Enrollment Status</label>
            <span className={`px-3 py-1 rounded-full text-sm ${
              student?.enrollment_status === 'active'
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}>
              {student?.enrollment_status || 'active'}
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
}



