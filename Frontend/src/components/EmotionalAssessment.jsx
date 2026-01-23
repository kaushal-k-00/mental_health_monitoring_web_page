import React, { useState,useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
// last add 
import { useAssessmentResult } from "../contexts/AssessmentResultContext";


const EmotionalAssessment = () => {
  const { user } = useAuth();
  
  const emotionQuestions = [
    { emotion: "Admiration", question: "Do you feel inspired by others' achievements?" },
    { emotion: "Adoration", question: "Do you feel deep affection or devotion towards someone?" },
    { emotion: "Aesthetic Appreciation", question: "Do you feel moved by art, music, or nature?" },
    { emotion: "Amusement", question: "Do you enjoy humor and small jokes easily?" },
    { emotion: "Anxiety", question: "Do you often feel tense or worried about the future?" },
    { emotion: "Awe", question: "Do you feel amazed or overwhelmed by grand experiences?" },
    { emotion: "Awkwardness", question: "Do you feel uncomfortable in social situations?" },
    { emotion: "Boredom", question: "Do you get bored easily when doing repetitive tasks?" },
    { emotion: "Calmness", question: "Do you feel peaceful even under stress?" },
    { emotion: "Confusion", question: "Do you get confused when faced with too many choices?" },
    { emotion: "Craving", question: "Do you strongly desire certain things or experiences?" },
    { emotion: "Disgust", question: "Do you feel revulsion towards certain people or situations?" },
    { emotion: "Empathetic pain", question: "Do others' suffering affect you emotionally?" },
    { emotion: "Entrancement", question: "Do you get absorbed in activities losing sense of time?" },
    { emotion: "Envy", question: "Do you feel jealous of others' success or possessions?" },
    { emotion: "Excitement", question: "Do you feel energized and enthusiastic about new things?" },
    { emotion: "Fear", question: "Do you feel scared or anxious in risky situations?" },
    { emotion: "Horror", question: "Do some events or thoughts terrify you intensely?" },
    { emotion: "Interest", question: "Do you enjoy exploring new topics deeply?" },
    { emotion: "Joy", question: "Do you often feel happiness and gratitude?" },
    { emotion: "Nostalgia", question: "Do you feel sentimental about past experiences?" },
    { emotion: "Romance", question: "Do you feel strong emotional connection with someone?" },
    { emotion: "Sadness", question: "Do you feel low or down for extended periods?" },
    { emotion: "Satisfaction", question: "Do you feel content after completing a task?" },
    { emotion: "Sexual desire", question: "Do you feel physical or romantic attraction to someone?" },
    { emotion: "Sympathy", question: "Do you care deeply about others' struggles?" },
    { emotion: "Triumph", question: "Do you feel proud after achieving something challenging?" }
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [responses, setResponses] = useState(Array(emotionQuestions.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  // last add
  const { setEmotionalAssessmentResult } = useAssessmentResult();

  useEffect(() => {
    if (showResult) {
      const resultData = calculateResults();
      setEmotionalAssessmentResult(resultData);
    }
  }, [showResult]);


  const stepSize = 5;

  const handleResponseChange = (index, value) => {
    const newResponses = [...responses];
    newResponses[index] = parseInt(value);
    setResponses(newResponses);
  };

  const handleNext = () => {
    const start = currentStep;
    const end = Math.min(currentStep + stepSize, emotionQuestions.length);
    
    // Validate current step
    for (let i = start; i < end; i++) {
      if (responses[i] === null) {
        alert("Please answer all questions before proceeding!");
        return;
      }
    }

    if (currentStep + stepSize >= emotionQuestions.length) {
      setShowResult(true);
    } else {
      setCurrentStep(currentStep + stepSize);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - stepSize);
    }
  };

  const calculateResults = () => {
    const emotionScores = emotionQuestions.map((q, i) => ({
      emotion: q.emotion,
      score: responses[i],
      percentage: Math.round((responses[i] / 5) * 100)
    }));

    const sorted = [...emotionScores].sort((a, b) => b.score - a.score);
    const top3 = sorted.slice(0, 3);

    return { emotionScores, sorted, top3 };
  };

  const resetAssessment = () => {
    setCurrentStep(0);
    setResponses(Array(emotionQuestions.length).fill(null));
    setShowResult(false);
  };

  if (showResult) {
    const { emotionScores, sorted, top3 } = calculateResults();

    return (
      <div className="assessment-container">
        <div className="assessment-header">
          <h1>Your Emotional Assessment Results</h1>
          <p>Understanding your emotional patterns is the first step toward better mental wellness.</p>
        </div>

        <div className="results-section">
          <div className="top-emotions glassmorphism-card">
            <h2>Your Strongest Emotions</h2>
            <div className="top-emotions-grid">
              {top3.map((emotion, index) => (
                <div key={emotion.emotion} className="top-emotion-card">
                  <div className="rank-badge">#{index + 1}</div>
                  <h3>{emotion.emotion}</h3>
                  <div className="score-display">
                    <div className="score-value">{emotion.score}/5</div>
                    <div className="score-bar">
                      <div 
                        className="score-fill" 
                        style={{ width: `${emotion.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="complete-profile glassmorphism-card">
            <h2>Complete Emotional Profile</h2>
            <div className="emotion-chart">
              {sorted.map((item) => (
                <div key={item.emotion} className="emotion-bar">
                  <div className="emotion-label">{item.emotion}</div>
                  <div className="bar-container">
                    <div 
                      className="bar" 
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <div className="emotion-score">{item.score}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="insights glassmorphism-card">
            <h2>Emotional Insights</h2>
            <div className="insights-content">
              {top3.some(e => ["Joy", "Calmness", "Satisfaction"].includes(e.emotion)) && (
                <p>You show strong positive emotions, which suggests good emotional well-being.</p>
              )}
              {top3.some(e => ["Anxiety", "Fear", "Sadness"].includes(e.emotion)) && (
                <p>You experience challenging emotions strongly. Consider mindfulness or talking to someone about these feelings.</p>
              )}
              {top3.some(e => ["Interest", "Excitement", "Aesthetic Appreciation"].includes(e.emotion)) && (
                <p>You have strong engagement with the world around you, which is great for personal growth.</p>
              )}
            </div>
          </div>

          <div className="assessment-actions">
            <button className="btn-primary" onClick={resetAssessment}>
              Take Assessment Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const start = currentStep;
  const end = Math.min(currentStep + stepSize, emotionQuestions.length);
  const progress = ((currentStep + stepSize) / emotionQuestions.length) * 100;

  return (
    <div className="assessment-container">
      <div className="assessment-header">
        <h1>Emotional Self-Assessment</h1>
        <p>Welcome back, {user?.name}! Rate each statement 1–5 based on how strongly you feel it.</p>
      </div>

      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="questions-container">
        {emotionQuestions.slice(start, end).map((question, index) => {
          const actualIndex = start + index;
          return (
            <div key={actualIndex} className="question-box glassmorphism-card">
              <p>
                <strong>{actualIndex + 1}. {question.emotion}</strong> - {question.question}
              </p>
              <div className="rating-options">
                {[5, 4, 3, 2, 1].map((value) => (
                  <div key={value} className="rating-option">
                    <input
                      type="radio"
                      id={`q${actualIndex}_${value}`}
                      name={`q${actualIndex}`}
                      value={value}
                      checked={responses[actualIndex] === value}
                      onChange={() => handleResponseChange(actualIndex, value)}
                    />
                    <label htmlFor={`q${actualIndex}_${value}`}>
                      <span>
                        {value === 5 && "Very Strongly"}
                        {value === 4 && "Strongly"}
                        {value === 3 && "Moderately"}
                        {value === 2 && "Slightly"}
                        {value === 1 && "Not at all"}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="assessment-navigation">
        <button 
          className="btn-secondary" 
          onClick={handlePrevious}
          disabled={currentStep === 0}
        >
          Previous
        </button>
        <button className="btn-primary" onClick={handleNext}>
          {currentStep + stepSize >= emotionQuestions.length ? 'Submit' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default EmotionalAssessment;