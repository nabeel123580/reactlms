import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Online from './pages/Online';
import OfflineDigital from './pages/OfflineDigital';
import Print from './pages/Print';
import Videos from './pages/Videos';
import Quizzes from './pages/Quizzes';
import './styles/global.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/home" element={<Home />} />
              <Route path="/online" element={<Online />} />
              <Route path="/offline" element={<OfflineDigital />} />
              <Route path="/print" element={<Print />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/quizzes" element={<Quizzes />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;