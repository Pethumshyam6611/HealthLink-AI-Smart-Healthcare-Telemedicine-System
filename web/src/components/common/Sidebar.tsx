import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  Video,
  FileText,
  Bot,
  User,
  Settings,
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const Sidebar = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  const patientLinks = [
    { to: '/patient/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/appointments/book', icon: Calendar, label: 'Appointments' },
    { to: '/ai-assistant', icon: Bot, label: 'AI Assistant' },
    { to: '/health-records', icon: FileText, label: 'Health Records' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  const doctorLinks = [
    { to: '/doctor/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/appointments', icon: Calendar, label: 'Appointments' },
    { to: '/patients', icon: User, label: 'Patients' },
    { to: '/video-calls', icon: Video, label: 'Video Calls' },
    { to: '/profile', icon: Settings, label: 'Settings' },
  ];

  const links = user?.role === 'doctor' ? doctorLinks : patientLinks;

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-surface shadow-card hidden lg:block">
      <nav className="p-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-card transition-colors ${
                isActive
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <link.icon className="w-5 h-5" />
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
