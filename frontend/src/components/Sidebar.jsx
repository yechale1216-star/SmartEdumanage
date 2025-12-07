import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const menuItems = {
  admin: [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/students', label: 'Students', icon: '👨‍🎓' },
    { path: '/admin/teachers', label: 'Teachers', icon: '👨‍🏫' },
    { path: '/admin/classes', label: 'Classes', icon: '🏫' },
    { path: '/admin/attendance', label: 'Attendance', icon: '✅' },
    { path: '/admin/exams', label: 'Exams & Grades', icon: '📝' },
    { path: '/admin/fees', label: 'Fees', icon: '💰' },
    { path: '/admin/announcements', label: 'Announcements', icon: '📢' },
  ],
  teacher: [
    { path: '/teacher/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/teacher/attendance', label: 'Mark Attendance', icon: '✅' },
    { path: '/teacher/grades', label: 'Grades', icon: '📝' },
    { path: '/teacher/assignments', label: 'Assignments', icon: '📄' },
    { path: '/teacher/messages', label: 'Messages', icon: '💬' },
  ],
  student: [
    { path: '/student/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/student/profile', label: 'Profile', icon: '👤' },
    { path: '/student/timetable', label: 'Timetable', icon: '📅' },
    { path: '/student/results', label: 'Results', icon: '📈' },
    { path: '/student/messages', label: 'Messages', icon: '💬' },
  ],
  parent: [
    { path: '/parent/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/parent/progress', label: 'Progress', icon: '📈' },
    { path: '/parent/attendance', label: 'Attendance', icon: '✅' },
    { path: '/parent/messages', label: 'Messages', icon: '💬' },
    { path: '/parent/fees', label: 'Fees', icon: '💰' },
  ],
};

export default function Sidebar({ open, setOpen }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const items = menuItems[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b">
            <h1 className="text-xl font-bold text-blue-600">SchoolMS</h1>
            <button
              onClick={() => setOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 overflow-y-auto py-4">
            {items.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors ${
                    isActive ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600' : ''
                  }`}
                >
                  <span className="mr-3 text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Info & Logout */}
          <div className="border-t p-4">
            <div className="flex items-center mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div className="ml-3 flex-1">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

