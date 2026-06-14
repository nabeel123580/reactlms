import React, { useState } from 'react';
import { Play, Clock } from 'lucide-react';

function Videos() {
  const [currentVideo, setCurrentVideo] = useState(0);

  const videoData = [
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

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>📺 Video Library</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div>
          <div style={{ background: '#000', borderRadius: '12px', overflow: 'hidden', aspectRatio: '16/9' }}>
            <iframe 
              width="100%" 
              height="100%" 
              src={videoData[currentVideo].embed}
              title={videoData[currentVideo].title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <h2 style={{ marginTop: '16px', fontSize: '1.25rem' }}>{videoData[currentVideo].title}</h2>
          <p style={{ color: '#6B7280' }}>{videoData[currentVideo].description}</p>
        </div>

        <div>
          <h3 style={{ marginBottom: '16px' }}>Up Next</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {videoData.map((video, idx) => (
              <div 
                key={video.id} 
                onClick={() => setCurrentVideo(idx)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  background: idx === currentVideo ? '#4F46E5' : 'white',
                  color: idx === currentVideo ? 'white' : '#111827',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  border: '1px solid #E5E7EB',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ background: idx === currentVideo ? 'rgba(255,255,255,0.2)' : '#F3F4F6', borderRadius: '4px', padding: '8px' }}>
                  <Play size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500 }}>{video.title}</div>
                  <div style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', opacity: 0.7 }}>
                    <Clock size={12} /> {video.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Videos;