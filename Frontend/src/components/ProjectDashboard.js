import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const ProgressDashboard = ({ userId }) => {
    const [progressData, setProgressData] = useState(null);
    const [timeRange, setTimeRange] = useState('week');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    console.log(`Step 5: Initializing Progress Dashboard for user ${userId}`);

    useEffect(() => {
        fetchProgressData();
    }, [userId, timeRange]);

    const fetchProgressData = async () => {
        console.log(`Step 5.1: Fetching progress data for user ${userId}`);
        
        try {
            setLoading(true);
            const response = await fetch(`http://localhost:5000/api/progress/${userId}`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('Step 5.2: Progress data received:', data);
            setProgressData(data);
            setError(null);
        } catch (err) {
            console.error('Step 5.2: Error fetching progress data:', err);
            setError('Failed to load progress data');
        } finally {
            setLoading(false);
        }
    };

    const addSampleMood = async (mood, intensity = 1) => {
        console.log(`Step 5.3: Adding sample mood: ${mood}`);
        
        try {
            const response = await fetch('http://localhost:5000/api/mood', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_id: userId,
                    mood: mood,
                    intensity: intensity,
                    notes: `Sample ${mood} entry for testing`
                })
            });

            if (response.ok) {
                console.log(`Step 5.3: Successfully added ${mood} mood`);
                fetchProgressData(); // Refresh data
            }
        } catch (err) {
            console.error('Error adding mood:', err);
        }
    };

    if (loading) {
        return (
            <div className="loading">
                <h3>Loading your progress data...</h3>
                <p>Step 5.4: Fetching and analyzing your mood patterns</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error">
                <h3>Error Loading Data</h3>
                <p>{error}</p>
                <button onClick={fetchProgressData}>Retry</button>
            </div>
        );
    }

    if (!progressData) {
        return (
            <div className="welcome">
                <h2>Welcome to Your Progress Tracker! 🎯</h2>
                <p>Step 5.5: No data yet. Start by adding your first mood entry:</p>
                <div className="sample-buttons">
                    <button onClick={() => addSampleMood('happy', 1.2)}>Add Happy Mood</button>
                    <button onClick={() => addSampleMood('neutral', 1)}>Add Neutral Mood</button>
                    <button onClick={() => addSampleMood('sad', 0.8)}>Add Sad Mood</button>
                </div>
            </div>
        );
    }

    const { summary, metrics, patterns, recommendations } = progressData;

    // Chart data preparation
    const moodChartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Mood Score',
                data: [6, 7, 5, 8, 6, 9, 7], // Sample data - replace with actual
                borderColor: '#4f46e5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                tension: 0.4,
                fill: true
            }
        ]
    };

    const consistencyData = {
        labels: patterns.frequent_moods.map(([mood]) => mood),
        datasets: [
            {
                label: 'Frequency',
                data: patterns.frequent_moods.map(([, count]) => count),
                backgroundColor: [
                    '#4f46e5',
                    '#10b981',
                    '#f59e0b',
                    '#ef4444',
                    '#8b5cf6'
                ]
            }
        ]
    };

    console.log('Step 5.6: Rendering dashboard with charts and metrics');

    return (
        <div className="progress-dashboard">
            <div className="dashboard-header">
                <h2>Your Mental Health Progress Dashboard</h2>
                <p>Step 5.6: Tracking your journey to better mental health</p>
                
                <div className="time-range-selector">
                    <button 
                        className={timeRange === 'week' ? 'active' : ''}
                        onClick={() => setTimeRange('week')}
                    >
                        Week
                    </button>
                    <button 
                        className={timeRange === 'month' ? 'active' : ''}
                        onClick={() => setTimeRange('month')}
                    >
                        Month
                    </button>
                    <button 
                        className={timeRange === 'all' ? 'active' : ''}
                        onClick={() => setTimeRange('all')}
                    >
                        All Time
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="summary-cards">
                <div className="card">
                    <h3>📊 Total Entries</h3>
                    <div className="value">{summary.total_entries}</div>
                    <div className="label">Mood records</div>
                </div>
                
                <div className="card">
                    <h3>🔥 Current Streak</h3>
                    <div className="value">{summary.current_streak} days</div>
                    <div className="label">Consistent tracking</div>
                </div>
                
                <div className="card">
                    <h3>⭐ Average Mood</h3>
                    <div className="value">{metrics.average_mood_score}/10</div>
                    <div className="label">This week</div>
                </div>
                
                <div className="card">
                    <h3>📈 Trend</h3>
                    <div className={`value trend-${summary.overall_trend}`}>
                        {summary.overall_trend}
                    </div>
                    <div className="label">Overall direction</div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="charts-section">
                <div className="chart-container">
                    <h3>Mood Trend Over Time</h3>
                    <Line 
                        data={moodChartData}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: { display: false },
                                title: { display: true, text: 'Weekly Mood Pattern' }
                            }
                        }}
                    />
                </div>
                
                <div className="chart-container">
                    <h3>Frequent Moods</h3>
                    <Doughnut 
                        data={consistencyData}
                        options={{
                            responsive: true,
                            plugins: {
                                legend: { position: 'bottom' }
                            }
                        }}
                    />
                </div>
            </div>

            {/* Insights & Recommendations */}
            <div className="insights-section">
                <div className="patterns">
                    <h3>🔍 Patterns & Insights</h3>
                    <div className="pattern-list">
                        <div className="pattern-item">
                            <strong>Most Frequent Moods:</strong>
                            {patterns.frequent_moods.map(([mood, count]) => (
                                <span key={mood} className="mood-tag">
                                    {mood} ({count})
                                </span>
                            ))}
                        </div>
                        <div className="pattern-item">
                            <strong>Best Time of Day:</strong> {patterns.best_time}
                        </div>
                        <div className="pattern-item">
                            <strong>Positive Streak:</strong> {patterns.streaks.positive} days
                        </div>
                        <div className="pattern-item">
                            <strong>Weekly Comparison:</strong> 
                            <span className={`comparison-${metrics.weekly_comparison}`}>
                                {metrics.weekly_comparison}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="recommendations">
                    <h3>💡 Personalized Recommendations</h3>
                    <ul>
                        {recommendations.map((rec, index) => (
                            <li key={index}>{rec}</li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                    <button onClick={() => addSampleMood('happy', 1.2)}>
                        Add Happy Entry
                    </button>
                    <button onClick={() => addSampleMood('neutral', 1)}>
                        Add Neutral Entry
                    </button>
                    <button onClick={fetchProgressData}>
                        Refresh Data
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProgressDashboard;