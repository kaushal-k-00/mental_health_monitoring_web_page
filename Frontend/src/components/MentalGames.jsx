import React, { useState, useEffect } from 'react';
// last add
import { useAssessmentResult } from "../contexts/AssessmentResultContext";


const MentalGames = () => {
  const [currentGame, setCurrentGame] = useState(null);
  const [gameResults, setGameResults] = useState([]);
  const [showReport, setShowReport] = useState(false);
  // last add
  const { setMentalGameResult } = useAssessmentResult();


  const games = [
    {
      id: 1,
      title: "Memory Match",
      description: "Test your memory and concentration",
      icon: "🧠",
      duration: "2-3 min",
      measures: ["Memory", "Focus", "Processing Speed"]
    },
    {
      id: 2,
      title: "Emotion Sort",
      description: "Categorize emotions quickly",
      icon: "😊",
      duration: "1-2 min",
      measures: ["Emotional Awareness", "Reaction Time", "Decision Making"]
    },
    {
      id: 3,
      title: "Pattern Recognition",
      description: "Identify patterns and sequences",
      icon: "🔍",
      duration: "2-3 min",
      measures: ["Logical Thinking", "Attention to Detail", "Problem Solving"]
    },
    {
      id: 4,
      title: "Stress Buster",
      description: "Relaxation and breathing exercise",
      icon: "🌊",
      duration: "3-4 min",
      measures: ["Stress Level", "Relaxation Response", "Mindfulness"]
    }
  ];

  const startGame = (gameId) => {
    setCurrentGame(gameId);
  };

  // const completeGame = (results) => {
  //   setGameResults(prev => [...prev, { ...results, timestamp: new Date().toISOString() }]);
  //   setCurrentGame(null);
  // };

  // last add=>
    const completeGame = (results) => {
  const finalScore = calculateWellnessScore();

  setMentalGameResult(finalScore);

  setGameResults(prev => [
    ...prev,
    { ...results, timestamp: new Date().toISOString() }
  ]);

  setCurrentGame(null);
};


  const calculateWellnessScore = () => {
    if (gameResults.length === 0) return null;

    const latestResults = gameResults[gameResults.length - 1];
    
    // Calculate scores based on game performance
    const scores = {
      cognitive: Math.min(100, Math.max(40, (latestResults.accuracy * 100 + latestResults.speed * 10))),
      emotional: Math.min(100, Math.max(40, (latestResults.emotionalScore * 100))),
      stress: Math.min(100, Math.max(20, 100 - (latestResults.stressLevel * 20))),
      focus: Math.min(100, Math.max(30, (latestResults.focusScore * 100)))
    };

    const overall = (scores.cognitive + scores.emotional + scores.stress + scores.focus) / 4;

    return {
      overall: Math.round(overall),
      categories: scores,
      recommendation: getRecommendation(overall),
      mood: getMoodIndicator(overall)
    };
  };

  const getRecommendation = (score) => {
    if (score >= 80) return "Excellent mental wellness! Keep up your healthy habits.";
    if (score >= 60) return "Good mental state. Consider adding mindfulness practices.";
    if (score >= 40) return "Moderate wellness. Try stress-reduction techniques.";
    return "Consider speaking with a mental health professional for support.";
  };

  const getMoodIndicator = (score) => {
    if (score >= 80) return { emoji: "😊", text: "Positive" };
    if (score >= 60) return { emoji: "🙂", text: "Balanced" };
    if (score >= 40) return { emoji: "😐", text: "Neutral" };
    return { emoji: "😔", text: "Challenged" };
  };

  const wellnessScore = calculateWellnessScore();

  if (currentGame === 1) return <MemoryMatchGame onComplete={completeGame} />;
  if (currentGame === 2) return <EmotionSortGame onComplete={completeGame} />;
  if (currentGame === 3) return <PatternRecognitionGame onComplete={completeGame} />;
  if (currentGame === 4) return <StressBusterGame onComplete={completeGame} />;

  if (showReport && wellnessScore) {
    return (
      <WellnessReport 
        score={wellnessScore} 
        onClose={() => setShowReport(false)}
        onRetake={() => setGameResults([])}
      />
    );
  }

  return (
    <section className="mental-games-section">
      <div className="container">
        <div className="games-header">
          <h2>Mental Wellness Puzzles</h2>
          <p>Engage with these quick games to gain insights into your cognitive and emotional wellbeing</p>
        </div>

        <div className="games-grid">
          {games.map(game => (
            <div key={game.id} className="game-card glassmorphism-card">
              <div className="game-icon">{game.icon}</div>
              <h3>{game.title}</h3>
              <p>{game.description}</p>
              <div className="game-duration">⏱️ {game.duration}</div>
              <div className="game-measures">
                <strong>Measures:</strong>
                <div className="measures-list">
                  {game.measures.map((measure, index) => (
                    <span key={index} className="measure-tag">{measure}</span>
                  ))}
                </div>
              </div>
              <button 
                className="btn-primary game-start-btn"
                onClick={() => startGame(game.id)}
              >
                Start Game
              </button>
            </div>
          ))}
        </div>

        {gameResults.length > 0 && (
          <div className="games-results">
            <div className="results-summary glassmorphism-card">
              <h3>Your Progress</h3>
              <p>You've completed {gameResults.length} game{gameResults.length !== 1 ? 's' : ''}</p>
              <button 
                className="btn-primary"
                onClick={() => setShowReport(true)}
              >
                View Wellness Report
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// Game 1: Memory Match
const MemoryMatchGame = ({ onComplete }) => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameStart] = useState(Date.now());

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const symbols = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍋'];
    const gameCards = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({ id: index, symbol, flipped: false }));
    setCards(gameCards);
  };

  const handleCardClick = (id) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;
      
      if (cards[first].symbol === cards[second].symbol) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        
        if (matched.length + 2 === cards.length) {
          const gameTime = ((Date.now() - gameStart) / 1000).toFixed(1);
          onComplete({
            accuracy: (matched.length + 2) / cards.length,
            speed: gameTime,
            focusScore: 1 - (moves / 20),
            emotionalScore: 0.8,
            stressLevel: 0.2
          });
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h3>Memory Match 🧠</h3>
        <p>Find matching pairs. Moves: {moves}</p>
      </div>
      <div className="memory-grid">
        {cards.map(card => (
          <div
            key={card.id}
            className={`memory-card ${
              flipped.includes(card.id) || matched.includes(card.id) ? 'flipped' : ''
            }`}
            onClick={() => handleCardClick(card.id)}
          >
            <div className="card-front">?</div>
            <div className="card-back">{card.symbol}</div>
          </div>
        ))}
      </div>
      <button className="btn-secondary" onClick={() => onComplete({ accuracy: 0, speed: 0, focusScore: 0, emotionalScore: 0, stressLevel: 0 })}>
        Skip Game
      </button>
    </div>
  );
};

// Game 2: Emotion Sort
const EmotionSortGame = ({ onComplete }) => {
  const [emotions, setEmotions] = useState([]);
  const [sorted, setSorted] = useState({ positive: [], negative: [] });
  const [timeLeft, setTimeLeft] = useState(60);
  const [score, setScore] = useState(0);

  useEffect(() => {
    initializeGame();
    const timer = setInterval(() => {
      setTimeLeft(time => {
        if (time <= 1) {
          clearInterval(timer);
          endGame();
          return 0;
        }
        return time - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const initializeGame = () => {
    const emotionList = [
      { text: "Joy", type: "positive" },
      { text: "Anger", type: "negative" },
      { text: "Peace", type: "positive" },
      { text: "Fear", type: "negative" },
      { text: "Love", type: "positive" },
      { text: "Sadness", type: "negative" },
      { text: "Excitement", type: "positive" },
      { text: "Anxiety", type: "negative" }
    ].sort(() => Math.random() - 0.5);
    setEmotions(emotionList);
  };

  const sortEmotion = (emotion, category) => {
    if ((category === 'positive' && emotion.type === 'positive') ||
        (category === 'negative' && emotion.type === 'negative')) {
      setScore(score + 10);
    }
    setEmotions(emotions.filter(e => e.text !== emotion.text));
    setSorted(prev => ({
      ...prev,
      [category]: [...prev[category], emotion]
    }));

    if (emotions.length === 1) {
      endGame();
    }
  };

  const endGame = () => {
    const accuracy = score / 80; // max score is 80
    onComplete({
      accuracy,
      speed: 60 - timeLeft,
      emotionalScore: accuracy,
      focusScore: accuracy * 0.8,
      stressLevel: 1 - accuracy
    });
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h3>Emotion Sort 😊</h3>
        <p>Sort emotions into positive/negative. Time: {timeLeft}s | Score: {score}</p>
      </div>
      <div className="emotion-sort-area">
        <div className="emotions-to-sort">
          <h4>Drag emotions to correct category:</h4>
          <div className="emotions-list">
            {emotions.map(emotion => (
              <div
                key={emotion.text}
                className="emotion-item"
                draggable
                onDragStart={e => e.dataTransfer.setData('text/plain', emotion.text)}
              >
                {emotion.text}
              </div>
            ))}
          </div>
        </div>
        
        <div className="sorting-areas">
          <div
            className="sort-area positive"
            onDragOver={e => e.preventDefault()}
            onDrop={e => {
              const emotionText = e.dataTransfer.getData('text/plain');
              const emotion = emotions.find(e => e.text === emotionText);
              if (emotion) sortEmotion(emotion, 'positive');
            }}
          >
            <h4>😊 Positive</h4>
            <div className="sorted-emotions">
              {sorted.positive.map(emotion => (
                <div key={emotion.text} className="emotion-item sorted">{emotion.text}</div>
              ))}
            </div>
          </div>
          
          <div
            className="sort-area negative"
            onDragOver={e => e.preventDefault()}
            onDrop={e => {
              const emotionText = e.dataTransfer.getData('text/plain');
              const emotion = emotions.find(e => e.text === emotionText);
              if (emotion) sortEmotion(emotion, 'negative');
            }}
          >
            <h4>😔 Negative</h4>
            <div className="sorted-emotions">
              {sorted.negative.map(emotion => (
                <div key={emotion.text} className="emotion-item sorted">{emotion.text}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Game 3: Pattern Recognition (simplified)
const PatternRecognitionGame = ({ onComplete }) => {
  const [patterns, setPatterns] = useState([]);
  const [currentPattern, setCurrentPattern] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);

  useEffect(() => {
    initializePatterns();
  }, []);

  const initializePatterns = () => {
    const patternList = [
      { sequence: '2,4,6,8', answer: '10' },
      { sequence: '1,1,2,3,5', answer: '8' },
      { sequence: 'A,C,E,G', answer: 'I' },
      { sequence: '▲,▼,▲,▼', answer: '▲' }
    ];
    setPatterns(patternList);
  };

  const checkAnswer = () => {
    if (userInput.trim().toUpperCase() === patterns[currentPattern].answer.toUpperCase()) {
      setScore(score + 25);
      if (currentPattern < patterns.length - 1) {
        setCurrentPattern(currentPattern + 1);
        setUserInput('');
      } else {
        onComplete({
          accuracy: 1,
          speed: patterns.length * 10,
          focusScore: 0.9,
          emotionalScore: 0.7,
          stressLevel: 0.3
        });
      }
    } else {
      alert('Try again!');
    }
  };

  return (
    <div className="game-container">
      <div className="game-header">
        <h3>Pattern Recognition 🔍</h3>
        <p>Identify the pattern and enter the next item. Score: {score}</p>
      </div>
      <div className="pattern-game">
        <div className="pattern-sequence">
          <h4>Sequence: {patterns[currentPattern]?.sequence}</h4>
          <p>What comes next?</p>
        </div>
        <div className="pattern-input">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Enter your answer..."
          />
          <button className="btn-primary" onClick={checkAnswer}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

// Game 4: Stress Buster
const StressBusterGame = ({ onComplete }) => {
  const [breathPhase, setBreathPhase] = useState('inhale');
  const [cycle, setCycle] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const phases = ['inhale', 'hold', 'exhale', 'hold'];
    let phaseIndex = 0;
    let currentCycle = 0;

    const breathTimer = setInterval(() => {
      setBreathPhase(phases[phaseIndex]);
      phaseIndex = (phaseIndex + 1) % phases.length;
      
      if (phaseIndex === 0) {
        currentCycle++;
        setCycle(currentCycle);
        
        if (currentCycle >= 3) {
          clearInterval(breathTimer);
          setCompleted(true);
          setTimeout(() => {
            onComplete({
              accuracy: 0.9,
              speed: 120,
              focusScore: 0.8,
              emotionalScore: 0.9,
              stressLevel: 0.1
            });
          }, 1000);
        }
      }
    }, 4000);

    return () => clearInterval(breathTimer);
  }, []);

  return (
    <div className="game-container">
      <div className="game-header">
        <h3>Stress Buster 🌊</h3>
        <p>Follow the breathing exercise. Cycle: {cycle}/3</p>
      </div>
      <div className="breathing-exercise">
        <div className={`breath-circle ${breathPhase}`}>
          <div className="breath-text">
            {breathPhase === 'inhale' && 'Breathe IN 👃'}
            {breathPhase === 'exhale' && 'Breathe OUT 👄'}
            {breathPhase === 'hold' && 'Hold ✋'}
          </div>
        </div>
        {completed && (
          <div className="completion-message">
            <h4>Great job! 🎉</h4>
            <p>You've completed the breathing exercise.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Wellness Report Component
const WellnessReport = ({ score, onClose, onRetake }) => {
  return (
    <div className="wellness-report">
      <div className="report-container glassmorphism-card">
        <div className="report-header">
          <h2>Your Mental Wellness Report</h2>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>
        
        <div className="overall-score">
          <div className="score-circle">
            <div className="score-value">{score.overall}</div>
            <div className="score-label">Overall Score</div>
          </div>
          <div className="mood-indicator">
            <span className="mood-emoji">{score.mood.emoji}</span>
            <span className="mood-text">{score.mood.text}</span>
          </div>
        </div>

        <div className="category-scores">
          <h3>Wellness Breakdown</h3>
          <div className="score-bars">
            {Object.entries(score.categories).map(([category, value]) => (
              <div key={category} className="score-bar-item">
                <div className="bar-label">
                  <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                  <span>{value}%</span>
                </div>
                <div className="bar-container">
                  <div 
                    className="bar-fill" 
                    style={{ width: `${value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="recommendation">
          <h3>Recommendation</h3>
          <p>{score.recommendation}</p>
        </div>

        <div className="report-actions">
          <button className="btn-primary" onClick={onRetake}>
            Retake Assessment
          </button>
          <button className="btn-secondary" onClick={onClose}>
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default MentalGames;