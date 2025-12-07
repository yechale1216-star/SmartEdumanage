import Card from '../../components/Card';

export default function StudentTimetable() {
  const timetable = [
    { time: '8:00 - 9:00', monday: 'Math', tuesday: 'Science', wednesday: 'English', thursday: 'Math', friday: 'Science' },
    { time: '9:00 - 10:00', monday: 'English', tuesday: 'Math', wednesday: 'Science', thursday: 'English', friday: 'Math' },
    { time: '10:00 - 11:00', monday: 'Science', tuesday: 'English', wednesday: 'Math', thursday: 'Science', friday: 'English' },
    { time: '11:00 - 12:00', monday: 'Break', tuesday: 'Break', wednesday: 'Break', thursday: 'Break', friday: 'Break' },
    { time: '12:00 - 1:00', monday: 'History', tuesday: 'Geography', wednesday: 'History', thursday: 'Geography', friday: 'History' },
    { time: '1:00 - 2:00', monday: 'PE', tuesday: 'Art', wednesday: 'PE', thursday: 'Music', friday: 'PE' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Timetable</h1>
        <p className="text-gray-600 mt-1">Your weekly class schedule</p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monday</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tuesday</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Wednesday</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thursday</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Friday</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {timetable.map((row, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {row.time}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.monday}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.tuesday}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.wednesday}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.thursday}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{row.friday}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}



