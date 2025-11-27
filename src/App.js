import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EmotionalAssessment from './components/EmotionalAssessment';
import SignIn from './components/Auth/SignIn';
import SignUp from './components/Auth/SignUp';
import KnowledgeBase from './components/KnowledgeBase';
import MentalGames from './components/MentalGames';
import './styles/global.css';

function AppContent() {
  const [currentSection, setCurrentSection] = useState('home');
  const { user } = useAuth();

  const renderSection = () => {
    switch (currentSection) {
      case 'assessment':
        return user ? <EmotionalAssessment /> : <SignIn onSwitchToSignUp={() => setCurrentSection('signup')} />;
      case 'signin':
        return <SignIn onSwitchToSignUp={() => setCurrentSection('signup')} />;
      case 'signup':
        return <SignUp onSwitchToSignIn={() => setCurrentSection('signin')} />;
      case 'knowledge':
        return <KnowledgeBase />;
      case 'games':
        return <MentalGames />;
      case 'home':
      default:
        return (
          <>
            <HeroSection onStartAssessment={() => setCurrentSection('assessment')} />
            <KnowledgeBase />
            <MentalGames />
          </>
        );
    }
  };

  return (
    <div className="App">
      <Navbar 
        currentSection={currentSection} 
        onSectionChange={setCurrentSection} 
      />
      {renderSection()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;