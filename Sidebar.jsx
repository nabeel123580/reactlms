// src/components/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Home, Monitor, BookOpen, Printer, PlayCircle, HelpCircle } from 'lucide-react';

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/' },
    { label: 'Home', icon: <Home size={18} />, path: '/home' },
    { label: 'Online', icon: <Monitor size={18} />, path: '/online' },
    { label: 'OfflineDigital', icon: <BookOpen size={18} />, path: '/offline' },
    { label: 'Print', icon: <Printer size={18} />, path: '/print' },
    { label: 'Videos', icon: <PlayCircle size={18} />, path: '/videos' },
    { label: 'Quizzes', icon: <HelpCircle size={18} />, path: '/quizzes' },
  ];

  return (
    <div style={{ 
      width: '250px', 
      background: 'white', 
      borderRight: '1px solid #E5E7EB', 
      padding: '16px 0', 
      height: '100vh' 
    }}>
      <h3 style={{ 
        padding: '0 16px 16px 16px', 
        color: '#6B7280', 
        fontSize: '0.75rem', 
        textTransform: 'uppercase', 
        letterSpacing: '1px' 
      }}>
        Main Menu
      </h3>
      <ul style={{ listStyle: 'none', padding: '0' }}>
        {menuItems.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                textDecoration: 'none',
                color: location.pathname === item.path ? '#4F46E5' : '#6B7280',
                background: location.pathname === item.path ? '#F3F4F6' : 'transparent',
                borderLeft: location.pathname === item.path ? '3px solid #4F46E5' : '3px solid transparent',
                transition: 'all 0.2s'
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;