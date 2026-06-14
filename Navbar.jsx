// src/components/Navbar.jsx
import React from 'react';
import { Bell, User } from 'lucide-react';

function Navbar() {
  return (
    <nav style={{ 
      height: '60px', 
      background: 'white', 
      borderBottom: '1px solid #E5E7EB', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      padding: '0 24px' 
    }}>
      <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#4F46E5' }}>
        LMS Platform
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Bell size={20} />
        <div style={{ 
          width: '32px', 
          height: '32px', 
          borderRadius: '50%', 
          background: '#4F46E5', 
          color: 'white', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          fontWeight: '600' 
        }}>
          A
        </div>
      </div>
    </nav>
  );
}

export default Navbar;