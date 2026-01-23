import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Navbar = ({ currentSection, onSectionChange }) => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuActive(!isMenuActive);
  };

  const handleNavClick = (section) => {
    onSectionChange(section);
    setIsMenuActive(false);
  };

  const handleSignOut = () => {
    signOut();
    handleNavClick('home');
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`} role="banner">
      <div className="navbar__container">
        <a 
          href="#home" 
          className="navbar__brand" 
          aria-label="Homepage"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <div className="logo-placeholder">
            <span>🌱</span>
          </div>
          The Mind Garden
        </a>
        
        <button 
          className={`navbar__toggle ${isMenuActive ? 'is-active' : ''}`}
          id="navbarToggle" 
          aria-label="Toggle navigation" 
          aria-controls="navbarMenu" 
          aria-expanded={isMenuActive}
          onClick={toggleMenu}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        
        <nav 
          id="navbarMenu" 
          className={`navbar__menu ${isMenuActive ? 'is-active' : ''}`} 
          role="navigation" 
          aria-labelledby="navbarToggle"
        >
          <ul className="navbar__list">
            <li className="navbar__item">
              <a 
                href="#home" 
                className={`navbar__link ${currentSection === 'home' ? 'navbar__link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('home');
                }}
              >
                <span>🏠</span>
                Home
              </a>
            </li>
            <li className="navbar__item">
              <a 
                href="#assessment" 
                className={`navbar__link ${currentSection === 'assessment' ? 'navbar__link--active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('assessment');
                }}
              >
                <span>🧠</span>
                Assessment
              </a>
            </li>
            
            {user ? (
              <>
                <li className="navbar__item">
                  <span className="navbar__user">
                    <span>👤</span>
                    Hello, {user.name}
                  </span>
                </li>
                <li className="navbar__item">
                  <button 
                    className="navbar__link navbar__link--signout"
                    onClick={handleSignOut}
                  >
                    <span>🚪</span>
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="navbar__item">
                  <a 
                    href="#signin" 
                    className={`navbar__link ${currentSection === 'signin' ? 'navbar__link--active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('signin');
                    }}
                  >
                    <span>🔑</span>
                    Sign In
                  </a>
                </li>
                <li className="navbar__item">
                  <a 
                    href="#signup" 
                    className={`navbar__link ${currentSection === 'signup' ? 'navbar__link--active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('signup');
                    }}
                  >
                    <span>📝</span>
                    Sign Up
                  </a>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;