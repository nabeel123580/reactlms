// src/components/CourseCard.jsx
import React from 'react';

function CourseCard({ title, description }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px' }}>
      <h3>{title || 'Course Title'}</h3>
      <p>{description || 'Course description goes here.'}</p>
    </div>
  );
}

export default CourseCard;