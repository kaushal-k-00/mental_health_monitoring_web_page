import React, { useState } from "react";

const HeroSection = ({ onStartAssessment }) => {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <>
      <section id="home" className="hero">
        <div className="hero-content glassmorphism-card">
          <h1>Your Journey to Mental Wellness, Powered by AI</h1>
          <p>
            The Mind Garden provides proactive, personalized mental health
            monitoring through intelligent analysis of your text and speech,
            helping you understand your emotional patterns and build lasting
            mental resilience.
          </p>

          <div className="hero-features">
            <div className="feature">
              <span>🔍</span>
              <span>Emotional Pattern Analysis</span>
            </div>
            <div className="feature">
              <span>📊</span>
              <span>Personalized Insights</span>
            </div>
            <div className="feature">
              <span>🔒</span>
              <span>100% Private & Secure</span>
            </div>
          </div>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={onStartAssessment}>
              <span>🧠</span>
              Start Your Free Assessment
            </button>
            <button className="btn-secondary" onClick={() => setShowDemo(true)}>
              <span>🎬</span>
              Watch the Demo
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Users Helped</div>
            </div>
            <div className="stat">
              <div className="stat-number">27</div>
              <div className="stat-label">Emotions Tracked</div>
            </div>
            <div className="stat">
              <div className="stat-number">99%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>

        <div className="hero-visual glassmorphism-card py-24">
          <div className="video-preview">
            <div className="video-thumbnail" onClick={() => setShowDemo(true)}>
              <div className="thumbnail-overlay">
                <div className="play-button">
                  <span>▶</span>
                </div>
                <div className="video-info">
                  <h4>Mind Garden Demo</h4>
                  <p>See how it works in 2 minutes</p>
                </div>
              </div>
              <img
                src={`https://img.youtube.com/vi/MaFv-SMgHb0/maxresdefault.jpg`}
                alt="Mind Garden Demo Video"
                className="thumbnail-image"
                onError={(e) => {
                  e.target.src = `https://img.youtube.com/vi/MaFv-SMgHb0/hqdefault.jpg`;
                }}
              />
            </div>
          </div>
          {/* last add */}
        <div
          className="hero-visual glassmorphism-card cursor-pointer hover:scale-[1.02] transition-transform mt-28"
          onClick={() => (window.location.href = "http://127.0.0.1:5500/mind-garden-chatbot/frontend/index.html")}
        >
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mb-4 shadow">
              <span className="text-4xl">💬</span>
            </div>

            <h4 className="text-xl font-semibold text-red-200 mb-2">
              Talk to Mind Garden
            </h4>

            <p className="text-green-200 text-sm mb-4">
              Share your thoughts with our AI mental health assistant.
            </p>

            <span className="text-indigo-100 font-medium">
              Start Conversation →
            </span>
          </div>
        </div>
        </div>
        
      </section>

      {/* Video Demo Modal with Real YouTube Video */}
      {showDemo && (
        <div className="video-modal-overlay">
          <div className="video-modal-content">
            <div className="video-modal-header">
              <h3>Mind Garden Demo</h3>
              <button
                className="close-button"
                onClick={() => setShowDemo(false)}
              >
                <span>✕</span>
              </button>
            </div>
            <div className="video-container">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/MaFv-SMgHb0?autoplay=1&rel=0`}
                title="Mind Garden Demo Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="video-description">
              <h4>See Mind Garden in Action</h4>
              <p>
                This demo shows how to use the emotional assessment, view your
                dashboard, and track your mental wellness journey.
              </p>
            </div>
          </div>
        </div>
      )}

      <section className="knowledge-preview">
        <div className="container">
          <div className="knowledge-header">
            <h2>Your Mental Wellness Resources</h2>
            <p>
              Access tools, insights, and support for your mental health journey
            </p>
          </div>

          <div className="knowledge-grid">
            <div className="knowledge-card glassmorphism-card">
              <div className="knowledge-icon">📚</div>
              <h3>Learning Resources</h3>
              <p>
                Understand emotions, mindfulness techniques, and mental wellness
                fundamentals
              </p>
              <ul className="knowledge-features">
                <li>Emotional Intelligence Guides</li>
                <li>Mindfulness Exercises</li>
                <li>Self-Care Practices</li>
              </ul>
            </div>

            <div className="knowledge-card glassmorphism-card">
              <div className="knowledge-icon">🛠️</div>
              <h3>Practical Tools</h3>
              <p>
                Daily exercises and techniques to improve your mental wellbeing
              </p>
              <ul className="knowledge-features">
                <li>Breathing Exercises</li>
                <li>Journaling Prompts</li>
                <li>Stress Management</li>
              </ul>
            </div>

            <div className="knowledge-card glassmorphism-card">
              <div className="knowledge-icon">📈</div>
              <h3>Progress Tracking</h3>
              <p>
                Monitor your emotional patterns and see your growth over time
              </p>
              <ul className="knowledge-features">
                <li>Emotional Trends</li>
                <li>Wellness Scores</li>
                <li>Personal Insights</li>
              </ul>
            </div>

            <div className="knowledge-card glassmorphism-card">
              <div className="knowledge-icon">🆘</div>
              <h3>Support Resources</h3>
              <p>
                Immediate help and professional resources when you need them
              </p>
              <ul className="knowledge-features">
                <li>Crisis Hotlines</li>
                <li>Therapist Directory</li>
                <li>Community Support</li>
              </ul>
            </div>
          </div>

          <div className="knowledge-cta">
            <div className="daily-tip glassmorphism-card">
              <h4>💡 Today's Wellness Tip</h4>
              <p>
                "Take 5 deep breaths when you feel overwhelmed. This simple
                practice can help reset your nervous system and bring clarity."
              </p>
            </div>
            <button className="btn-primary" onClick={onStartAssessment}>
              Start Your Wellness Journey
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
