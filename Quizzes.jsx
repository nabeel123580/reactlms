import React, { useState } from 'react';
import { useLMS } from '../context/LMSContext';

function Quizzes() {
  const { updateQuizScore } = useLMS();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const quizData = [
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

  const handleAnswer = (optionIndex) => {
    setAnswers({
      ...answers,
      [quizData[currentQuestion].id]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setSubmitted(true);
      let score = 0;
      quizData.forEach(q => {
        if (answers[q.id] === q.correct) score++;
      });
      const percentage = Math.round((score / quizData.length) * 100);
      updateQuizScore(percentage);
    }
  };

  if (submitted) {
    let score = 0;
    quizData.forEach(q => {
      if (answers[q.id] === q.correct) score++;
    });
    const percentage = Math.round((score / quizData.length) * 100);

    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', padding: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '16px' }}>Quiz Results</h1>
        <div style={{ fontSize: '4rem', fontWeight: '700', color: '#4F46E5', marginBottom: '16px' }}>
          {percentage}%
        </div>
        <p style={{ color: '#6B7280', marginBottom: '24px' }}>
          You got {score} out of {quizData.length} questions correct.
        </p>
        <button 
          className="btn-primary" 
          onClick={() => { setSubmitted(false); setCurrentQuestion(0); setAnswers({}); }}
          style={{ padding: '10px 24px', border: 'none', borderRadius: '6px', background: '#4F46E5', color: 'white', cursor: 'pointer' }}
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h1>📝 Quiz</h1>
        <div style={{ background: '#F3F4F6', padding: '8px 16px', borderRadius: '20px', fontSize: '0.875rem' }}>
          Question {currentQuestion + 1} of {quizData.length}
        </div>
      </div>

      <div style={{ background: 'white', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: '1px solid #E5E7EB' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '1.25rem' }}>{quizData[currentQuestion].question}</h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
          {quizData[currentQuestion].options.map((option, idx) => (
            <label key={idx} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              cursor: 'pointer',
              background: answers[quizData[currentQuestion].id] === idx ? '#F3F4F6' : 'transparent'
            }}>
              <input 
                type="radio" 
                name="quiz" 
                value={idx}
                checked={answers[quizData[currentQuestion].id] === idx}
                onChange={() => handleAnswer(idx)}
                style={{ accentColor: '#4F46E5' }}
              />
              {option}
            </label>
          ))}
        </div>

        <button 
          style={{ 
            width: '100%', 
            padding: '12px', 
            background: '#4F46E5', 
            color: 'white', 
            border: 'none', 
            borderRadius: '8px', 
            fontWeight: '500', 
            cursor: 'pointer',
            opacity: answers[quizData[currentQuestion].id] === undefined ? 0.5 : 1
          }}
          onClick={handleNext}
          disabled={answers[quizData[currentQuestion].id] === undefined}
        >
          {currentQuestion < quizData.length - 1 ? 'Next Question' : 'Submit Quiz'}
        </button>
      </div>
    </div>
  );
}

export default Quizzes;