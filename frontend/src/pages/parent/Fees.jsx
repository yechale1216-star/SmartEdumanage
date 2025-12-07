import { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import Card from '../../components/Card';
import Table from '../../components/Table';
import { useAuth } from '../../context/AuthContext';

export default function ParentFees() {
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState(null);
  const [fees, setFees] = useState([]);

  useEffect(() => {
    fetchChildren();
  }, []);

  useEffect(() => {
    if (selectedChild) {
      fetchFees();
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

  const fetchFees = async () => {
    try {
      const response = await api.getStudentFees(selectedChild);
      setFees(response.data);
    } catch (error) {
      console.error('Error fetching fees:', error);
    }
  };

  const totalPending = fees.filter(f => f.status === 'pending').reduce((sum, f) => sum + (f.amount || 0), 0);
  const totalPaid = fees.filter(f => f.status === 'paid').reduce((sum, f) => sum + (f.amount || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Fee Management</h1>
        <p className="text-gray-600 mt-1">View and manage fee invoices</p>
      </div>

      {children.length > 0 && (
        <>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-gray-600">Pending Fees</p>
                <p className="text-2xl font-bold text-yellow-600">${totalPending.toLocaleString()}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Paid Fees</p>
                <p className="text-2xl font-bold text-green-600">${totalPaid.toLocaleString()}</p>
              </div>
            </div>

            <Table headers={['Description', 'Amount', 'Due Date', 'Status', 'Paid Date']}>
              {fees.map((fee) => (
                <tr key={fee.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {fee.description || 'Fee Invoice'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${fee.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(fee.due_date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      fee.status === 'paid'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {fee.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {fee.paid_date ? new Date(fee.paid_date).toLocaleDateString() : '-'}
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
        </>
      )}
    </div>
  );
}



