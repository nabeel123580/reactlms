// src/components/CourseCard.jsx
import React from 'react';
import { useLMS } from '../context/LMSContext';
import '../styles/global.css';

export default function CourseCard({ course }) {
  const { enrollInCourse } = useLMS();
  
  return (
    <div className="card">
      <h3>{course.title}</h3>
      <p>Type: {course.type}</p>
      <button onClick={() => enrollInCourse(course)}>Enroll Now</button>
    </div>
  );
}