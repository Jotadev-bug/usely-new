import React, { useState, useContext } from 'react';
import SearchBar from './SearchBar';
import { ThemeContext } from '../context/ThemeContext';
import { NotificationContext } from '../context/NotificationContext';

const Header = ({ onSearch }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const { notifications, markAsRead } = useContext(NotificationContext);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 theme-transition ${
      isDarkMode 
        ? 'bg-dark-bg border-b-2 border-usely-green-soft' 
        : 'bg-light-bg border-b-2 border-usely-green-soft'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="mr-2">
              <img 
                src="/uselylogo.png" 
                alt="Usely Logo" 
                className="w-8 h-8 object-contain"
              />
            </div>
            <h1 className={`text-xl font-bold theme-transition ${
              isDarkMode ? 'text-dark-text' : 'text-light-text'
            }`}>
              Usely
            </h1>
          </div>
          
          <div className="flex-1 max-w-2xl mx-8">
            <SearchBar onSearch={onSearch} />
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="theme-toggle p-2 text-usely-green-soft hover:text-usely-green-softer transition-all duration-300 rounded-lg hover:bg-opacity-10 hover:bg-usely-green-soft"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <div className="relative">
              <button className="p-2 text-usely-green-soft hover:text-usely-green-softer transition-colors duration-200 relative">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>
            
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-10 h-10 rounded-full bg-usely-green-soft border-2 border-usely-green-soft hover:border-usely-green-softer transition-colors duration-200 flex items-center justify-center"
              >
                <svg className="w-6 h-6 text-usely-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </button>
              
              {isProfileOpen && (
                <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg theme-transition ${
                  isDarkMode 
                    ? 'bg-dark-card border-2 border-usely-green-soft' 
                    : 'bg-light-card border-2 border-usely-green-soft'
                }`}>
                  <div className="py-2">
                    <a href="#" className={`block px-4 py-2 transition-colors duration-200 ${
                      isDarkMode 
                        ? 'text-dark-text hover:bg-usely-green-soft hover:text-usely-black' 
                        : 'text-light-text hover:bg-usely-green-soft hover:text-usely-black'
                    }`}>
                      Profile
                    </a>
                    <a href="#" className={`block px-4 py-2 transition-colors duration-200 ${
                      isDarkMode 
                        ? 'text-dark-text hover:bg-usely-green-soft hover:text-usely-black' 
                        : 'text-light-text hover:bg-usely-green-soft hover:text-usely-black'
                    }`}>
                      Favorites
                    </a>
                    <a href="#" className={`block px-4 py-2 transition-colors duration-200 ${
                      isDarkMode 
                        ? 'text-dark-text hover:bg-usely-green-soft hover:text-usely-black' 
                        : 'text-light-text hover:bg-usely-green-soft hover:text-usely-black'
                    }`}>
                      Settings
                    </a>
                    <a href="#" className={`block px-4 py-2 transition-colors duration-200 ${
                      isDarkMode 
                        ? 'text-dark-text hover:bg-usely-green-soft hover:text-usely-black' 
                        : 'text-light-text hover:bg-usely-green-soft hover:text-usely-black'
                    }`}>
                      Sign Out
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
