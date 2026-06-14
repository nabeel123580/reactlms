// src/pages/Online.jsx
import React from 'react';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/course';

export default function Online() {
  return (
    <div className="page-content">
      <h2>Online Courses</h2>
      <div className="course-grid">
        {courses.filter(c => c.type === "Online").map(c => <CourseCard key={c.id} course={c} />)}
      </div>
    </div>
  );
}
// (Do the same for OfflineDigital.jsx and Print.jsx by filtering the courses array)