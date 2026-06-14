import React, { createContext, useContext, useState } from 'react';

const LMSContext = createContext();

export function LMSProvider({ children }) {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [quizScore, setQuizScore] = useState(0);

  // --- REAL COURSES ---
  const courses = [
    {
      id: 1,
      title: 'React for Beginners',
      category: 'Online',
      progress: 40,
      description: 'Learn React from scratch with hooks and components.',
      videoId: 'Ke90Tje7VS0'
    },
    {
      id: 2,
      title: 'JavaScript Mastery',
      category: 'Online',
      progress: 0,
      description: 'Deep dive into JavaScript ES6+ and async programming.',
      videoId: 'W6NZfCO5cEI'
    },
    {
      id: 3,
      title: 'CSS Grid & Flexbox',
      category: 'OfflineDigital',
      progress: 75,
      description: 'Master modern CSS layout techniques.',
      videoId: '9zBsd4EItR0'
    },
    {
      id: 4,
      title: 'Full Stack Development',
      category: 'Print',
      progress: 20,
      description: 'Build complete web applications with Node.js and React.',
      videoId: 'OeEHJkkM_qY'
    }
  ];

  // --- REAL VIDEO LIBRARY ---
  const videos = [
    {
      id: 1,
      title: 'React Hooks Explained',
      duration: '12:30',
      embed: 'https://www.youtube.com/embed/Ke90Tje7VS0',
      description: 'Learn how to use useState, useEffect, and custom hooks.'
    },
    {
      id: 2,
      title: 'State Management in React',
      duration: '18:45',
      embed: 'https://www.youtube.com/embed/9U3IhLAnSxM',
      description: 'Understand context API and reducers for state management.'
    },
    {
      id: 3,
      title: 'React Router v6',
      duration: '10:20',
      embed: 'https://www.youtube.com/embed/Ul3y1LXxzdU',
      description: 'Implement routing and nested routes in your React app.'
    }
  ];

  // --- INTERACTIVE QUIZZES ---
  const quizzes = [
    {
      id: 1,
      question: 'What is React primarily used for?',
      options: ['Building user interfaces', 'Database management', 'Server-side rendering', 'Data analysis'],
      correct: 0
    },
    {
      id: 2,
      question: 'Which hook is used for managing state in React?',
      options: ['useEffect', 'useState', 'useContext', 'useReducer'],
      correct: 1
    },
    {
      id: 3,
      question: 'What is the virtual DOM?',
      options: ['A real DOM', 'A lightweight copy of the DOM', 'A database', 'A server'],
      correct: 1
    }
  ];

  const enrollInCourse = (courseId) => {
    if (!enrolledCourses.includes(courseId)) {
      setEnrolledCourses([...enrolledCourses, courseId]);
    }
  };

  const updateQuizScore = (score) => {
    setQuizScore(score);
  };

  return (
    <LMSContext.Provider
      value={{
        courses,
        videos,
        quizzes,
        enrolledCourses,
        enrollInCourse,
        quizScore,
        updateQuizScore,
      }}
    >
      {children}
    </LMSContext.Provider>
  );
}

export function useLMS() {
  return useContext(LMSContext);
}