import { NavLink } from 'react-router-dom';
import { FiHome, FiMessageCircle, FiGlobe, FiLayers, FiBookOpen, FiUsers, FiSettings, FiBarChart2, FiShield } from 'react-icons/fi';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: FiHome },
  { label: 'Ask KEA', path: '/crm', icon: FiMessageCircle },
  { label: 'Websites', path: '/websites', icon: FiGlobe },
  { label: 'Funnels', path: '/funnels', icon: FiLayers },
  { label: 'Courses', path: '/courses', icon: FiBookOpen },
  { label: 'CRM', path: '/crm', icon: FiShield },
  { label: 'Sales Hub', path: '/sales-hub', icon: FiBarChart2 },
  { label: 'Team', path: '/team', icon: FiUsers },
  { label: 'Domains', path: '/domains', icon: FiGlobe },
  { label: 'Settings', path: '/settings', icon: FiSettings },
];

function Sidebar() {
  return (
    <aside className="hidden w-72 flex-col border-r border-slate-800 bg-slate-900 p-4 text-slate-200 lg:flex">
      <div className="mb-10 px-3 text-2xl font-semibold">KEA Clone</div>
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                  isActive ? 'bg-slate-800 text-white shadow-soft' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
