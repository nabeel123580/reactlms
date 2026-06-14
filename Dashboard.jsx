import React from 'react';
import { useLMS } from '../context/LMSContext';
import { BookOpen, CheckCircle, BarChart, Award } from 'lucide-react';

function Dashboard() {
  const { courses, enrolledCourses, enrollInCourse, quizScore } = useLMS();

  const totalCourses = courses.length;
  const enrolledCount = enrolledCourses.length;
  const progressAvg = courses.reduce((acc, c) => acc + c.progress, 0) / totalCourses;

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.5rem' }}>Welcome back, Student 👋</h1>
        <p style={{ color: '#6B7280' }}>Here's what's happening with your learning today.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h4><BookOpen size={16} style={{ display: 'inline', marginRight: '6px' }} /> Total Courses</h4>
          <div className="number">{totalCourses}</div>
        </div>
        <div className="stat-card">
          <h4><CheckCircle size={16} style={{ display: 'inline', marginRight: '6px' }} /> Enrolled</h4>
          <div className="number">{enrolledCount}</div>
        </div>
        <div className="stat-card">
          <h4><BarChart size={16} style={{ display: 'inline', marginRight: '6px' }} /> Avg Progress</h4>
          <div className="number">{Math.round(progressAvg)}%</div>
        </div>
        <div className="stat-card">
          <h4><Award size={16} style={{ display: 'inline', marginRight: '6px' }} /> Quiz Score</h4>
          <div className="number">{quizScore > 0 ? `${quizScore}%` : '--'}</div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>My Courses</h2>
      <div className="course-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-header">{course.title}</div>
            <div className="course-body">
              <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '12px' }}>
                {course.description}
              </p>
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#6B7280' }}>
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div style={{ background: '#E5E7EB', height: '6px', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${course.progress}%`, background: '#4F46E5', height: '100%' }}></div>
                </div>
              </div>
              <button 
                className={enrolledCourses.includes(course.id) ? "btn-secondary" : "btn-primary"}
                onClick={() => enrollInCourse(course.id)}
                style={{ width: '100%', padding: '8px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
              >
                {enrolledCourses.includes(course.id) ? '✅ Enrolled' : 'Enroll Now'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;