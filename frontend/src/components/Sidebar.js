// src/components/Sidebar.js - Sidebar navigation component
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊', roles: ['Admin', 'Company', 'Auditor'] },
    { name: 'Companies', href: '/companies', icon: '🏢', roles: ['Admin'] },
    { name: 'Oil Fields', href: '/oil-fields', icon: '⛽', roles: ['Admin', 'Company'] },
    { name: 'Production Data', href: '/production-data', icon: '📈', roles: ['Admin', 'Company', 'Auditor'] },
    { name: 'Notifications', href: '/notifications', icon: '🔔', roles: ['Admin', 'Company', 'Auditor'] },
  ];

  const filteredNavigation = navigation.filter(item =>
    item.roles.includes(user?.role)
  );

  return (
    <div className="bg-gray-800 text-white w-64 space-y-6 py-7 px-2 absolute inset-y-0 left-0 transform -translate-x-full md:relative md:translate-x-0 transition duration-200 ease-in-out">
      <div className="text-white flex items-center space-x-2 px-4">
        <span className="text-2xl">⛽</span>
        <span className="text-xl font-extrabold">OPDMS</span>
      </div>
      <nav>
        {filteredNavigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`block py-2.5 px-4 rounded transition duration-200 ${
              location.pathname === item.href
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
