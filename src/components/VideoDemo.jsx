import React, { useState } from 'react';

const VideoDemo = ({ onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Mock video data - in a real app, you'd use actual video files
  const demoVideos = [
    {
      id: 1,
      title: "Getting Started with Emotional Assessment",
      description: "Learn how to take your first emotional assessment and understand your results",
      duration: "2:30"
    },
    {
      id: 2,
      title: "Understanding Your Emotional Dashboard",
      description: "Navigate your personal dashboard and track your mental wellness journey",
      duration: "3:15"
    },
    {
      id: 3,
      title: "Using Mindfulness Features",
      description: "Discover built-in mindfulness exercises and daily wellness tips",
      duration: "4:20"
    }
  ];

  const [currentVideo, setCurrentVideo] = useState(demoVideos[0]);

  const handleVideoSelect = (video) => {
    setCurrentVideo(video);
    setIsPlaying(true);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="video-demo-container">
      <div className="video-demo-modal glassmorphism-card">
        {/* Header */}
        <div className="video-demo-header">
          <h2>Mind Garden Demo</h2>
          <button className="close-button" onClick={onClose}>
            <span>✕</span>
          </button>
        </div>

        <div className="video-demo-content">
          {/* Video Player Section */}
          <div className="video-player-section">
            <div className="video-player glassmorphism-card">
              {isPlaying ? (
                <div className="video-playing">
                  <div className="video-placeholder">
                    <div className="playing-animation">
                      <div className="play-bars">
                        <div className="bar"></div>
                        <div className="bar"></div>
                        <div className="bar"></div>
                        <div className="bar"></div>
                        <div className="bar"></div>
                      </div>
                    </div>
                    <h3>Now Playing: {currentVideo.title}</h3>
                    <p>{currentVideo.description}</p>
                  </div>
                  <div className="video-controls">
                    <button className="control-button" onClick={handlePlayPause}>
                      <span>⏸️</span> Pause
                    </button>
                    <div className="video-progress">
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: '45%' }}></div>
                      </div>
                      <span className="time">1:15 / {currentVideo.duration}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="video-paused">
                  <div className="play-icon" onClick={handlePlayPause}>
                    <span>▶️</span>
                  </div>
                  <h3>Ready to Watch</h3>
                  <p>Select a video and click play to start the demo</p>
                </div>
              )}
            </div>
          </div>

          {/* Video List Section */}
          <div className="video-list-section">
            <h3>Demo Videos</h3>
            <div className="video-list">
              {demoVideos.map(video => (
                <div 
                  key={video.id}
                  className={`video-item glassmorphism-card ${
                    currentVideo.id === video.id ? 'active' : ''
                  }`}
                  onClick={() => handleVideoSelect(video)}
                >
                  <div className="video-thumbnail">
                    <span>🎬</span>
                  </div>
                  <div className="video-info">
                    <h4>{video.title}</h4>
                    <p>{video.description}</p>
                    <span className="video-duration">⏱️ {video.duration}</span>
                  </div>
                  {currentVideo.id === video.id && (
                    <div className="currently-playing">
                      <span>🔊</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Demo Features */}
        <div className="demo-features">
          <h3>What You'll Learn</h3>
          <div className="features-grid">
            <div className="feature-item">
              <span>📊</span>
              <h4>Emotional Tracking</h4>
              <p>Monitor your daily emotional patterns</p>
            </div>
            <div className="feature-item">
              <span>🧘</span>
              <h4>Mindfulness Tools</h4>
              <p>Access guided exercises and tips</p>
            </div>
            <div className="feature-item">
              <span>📈</span>
              <h4>Progress Insights</h4>
              <p>Understand your mental wellness journey</p>
            </div>
            <div className="feature-item">
              <span>🔒</span>
              <h4>Privacy First</h4>
              <p>Your data stays on your device</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoDemo;