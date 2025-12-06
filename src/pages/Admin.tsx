 import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  BookOpen, 
  Users, 
  Settings, 
  FileText,
  Building,
  UserCircle,
  LogOut
} from 'lucide-react';
import Dashboard from '../components/admin/Dashboard';
import PublicationManager from '../components/admin/PublicationManager';
import CollaboratorManager from '../components/admin/CollaboratorManager';
import UserManager from '../components/admin/UserManager';
import SettingsPage from '../components/admin/SettingsPage';
import { useAuth } from '../context/AuthContext';

const Admin = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/admin', icon: BarChart3, label: 'Dashboard' },
    { path: '/admin/publications', icon: BookOpen, label: 'Publications' },
    { path: '/admin/collaborators', icon: Users, label: 'Collaborators' },
    { path: '/admin/institutions', icon: Building, label: 'Institutions' },
    { path: '/admin/research', icon: FileText, label: 'Research' },
    { path: '/admin/users', icon: UserCircle, label: 'Users' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-slate-800 shadow-lg h-screen sticky top-0">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-primary-500">Admin Panel</h1>
            <div className="mt-6 flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
                <UserCircle className="text-primary-500" size={24} />
              </div>
              <div>
                <p className="font-medium">{user?.name}</p>
                <p className="text-sm text-gray-500 dark:text-slate-400">{user?.role}</p>
              </div>
            </div>
          </div>

          <nav className="mt-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center px-6 py-3 transition-colors ${
                  location.pathname === item.path
                    ? 'bg-primary-50 dark:bg-slate-700 text-primary-500 border-r-4 border-primary-500'
                    : 'text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                }`}
              >
                <item.icon size={20} className="mr-3" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-0 w-full p-6">
            <button
              onClick={logout}
              className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <LogOut size={20} className="mr-3" />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/publications" element={<PublicationManager />} />
            <Route path="/collaborators" element={<CollaboratorManager />} />
            <Route path="/users" element={<UserManager />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Admin;