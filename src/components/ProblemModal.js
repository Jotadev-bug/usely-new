import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const ProblemModal = ({ problem, isOpen, onClose }) => {
  const { isDarkMode } = useContext(ThemeContext);

  if (!isOpen) return null;

  const sentimentColors = {
    positive: 'text-green-400',
    negative: 'text-red-400',
    neutral: 'text-yellow-400'
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`border border-usely-green-soft rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto theme-transition ${
        isDarkMode ? 'bg-dark-card' : 'bg-light-card'
      }`}>
        <div className="p-6 space-y-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className={`text-2xl font-bold mb-2 theme-transition ${
                isDarkMode ? 'text-dark-text' : 'text-light-text'
              }`}>
                {problem.title}
              </h2>
              <div className="text-usely-green-soft text-lg font-medium mb-2">
                {problem.concept}
              </div>
              <p className={`text-base leading-relaxed theme-transition ${
                isDarkMode ? 'text-dark-text text-opacity-80' : 'text-light-text text-opacity-80'
              }`}>
                {problem.description}
              </p>
            </div>
            <button
              onClick={onClose}
              className={`ml-4 p-2 transition-colors duration-200 ${
                isDarkMode 
                  ? 'text-dark-text hover:text-usely-green-soft' 
                  : 'text-light-text hover:text-usely-green-soft'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`rounded-lg p-4 theme-transition ${
              isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
            }`}>
              <h3 className={`text-lg font-semibold mb-3 theme-transition ${
                isDarkMode ? 'text-dark-text' : 'text-light-text'
              }`}>Metrics Overview</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className={`theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>Score</span>
                  <span className="text-usely-green-soft font-bold">{problem.score}</span>
                </div>
                <div className="flex justify-between">
                  <span className={`theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>Mentions</span>
                  <span className="text-usely-green-soft">{problem.mentions}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className={`theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>Frustration</span>
                  <span className="text-usely-green-soft">{problem.frustration}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className={`theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>Reach</span>
                  <span className="text-usely-green-soft">{problem.reach}/5</span>
                </div>
              </div>
            </div>

            <div className={`rounded-lg p-4 theme-transition ${
              isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
            }`}>
              <h3 className={`text-lg font-semibold mb-3 theme-transition ${
                isDarkMode ? 'text-dark-text' : 'text-light-text'
              }`}>Sentiment Analysis</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className={`theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>Overall</span>
                  <span className={`${sentimentColors[problem.sentiment?.overall || 'neutral']}`}>
                    {problem.sentiment?.overall || 'neutral'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>Reddit</span>
                  <span className={`${sentimentColors[problem.sentiment?.reddit || 'neutral']}`}>
                    {problem.sentiment?.reddit || 'neutral'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>Twitter</span>
                  <span className={`${sentimentColors[problem.sentiment?.twitter || 'neutral']}`}>
                    {problem.sentiment?.twitter || 'neutral'}
                  </span>
                </div>
              </div>
            </div>

            <div className={`rounded-lg p-4 theme-transition ${
              isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
            }`}>
              <h3 className={`text-lg font-semibold mb-3 theme-transition ${
                isDarkMode ? 'text-dark-text' : 'text-light-text'
              }`}>Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full p-2 bg-usely-green-soft text-usely-black rounded hover:bg-usely-green-softer transition-colors duration-200">
                  Save to Favorites
                </button>
                <button className={`w-full p-2 rounded transition-colors duration-200 ${
                  isDarkMode
                    ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
                    : 'bg-light-border text-light-text hover:bg-light-surface'
                }`}>
                  Export PDF
                </button>
                <button className={`w-full p-2 rounded transition-colors duration-200 ${
                  isDarkMode
                    ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
                    : 'bg-light-border text-light-text hover:bg-light-surface'
                }`}>
                  Share
                </button>
              </div>
            </div>
          </div>

          <div className={`rounded-lg p-4 theme-transition ${
            isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
          }`}>
            <h3 className={`text-lg font-semibold mb-3 theme-transition ${
              isDarkMode ? 'text-dark-text' : 'text-light-text'
            }`}>User Quotes & Discussions</h3>
            <div className="space-y-4">
              {problem.userQuotes?.map((quote, index) => (
                <div key={index} className="border-l-4 border-usely-green-soft pl-4">
                  <p className={`text-opacity-90 mb-2 theme-transition ${
                    isDarkMode ? 'text-dark-text' : 'text-light-text'
                  }`}>"{quote.text}"</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className={`text-opacity-70 theme-transition ${
                      isDarkMode ? 'text-dark-text' : 'text-light-text'
                    }`}>
                      — {quote.author} on {quote.source}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs ${sentimentColors[quote.sentiment]}`}>
                      {quote.sentiment}
                    </span>
                  </div>
                </div>
              )) || (
                <p className={`text-opacity-70 theme-transition ${
                  isDarkMode ? 'text-dark-text' : 'text-light-text'
                }`}>No user quotes available yet.</p>
              )}
            </div>
          </div>

          <div className={`rounded-lg p-4 theme-transition ${
            isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
          }`}>
            <h3 className={`text-lg font-semibold mb-3 theme-transition ${
              isDarkMode ? 'text-dark-text' : 'text-light-text'
            }`}>Related Discussions</h3>
            <div className="space-y-3">
              {problem.relatedDiscussions?.map((discussion, index) => (
                <div key={index} className={`flex items-center justify-between p-3 rounded theme-transition ${
                  isDarkMode ? 'bg-gray-700' : 'bg-light-card'
                }`}>
                  <div>
                    <h4 className={`font-medium theme-transition ${
                      isDarkMode ? 'text-dark-text' : 'text-light-text'
                    }`}>{discussion.title}</h4>
                    <p className={`text-opacity-70 text-sm theme-transition ${
                      isDarkMode ? 'text-dark-text' : 'text-light-text'
                    }`}>{discussion.source}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-usely-green-soft font-bold">{discussion.score}</div>
                    <div className={`text-opacity-70 text-xs theme-transition ${
                      isDarkMode ? 'text-dark-text' : 'text-light-text'
                    }`}>{discussion.participants} participants</div>
                  </div>
                </div>
              )) || (
                <p className={`text-opacity-70 theme-transition ${
                  isDarkMode ? 'text-dark-text' : 'text-light-text'
                }`}>No related discussions found.</p>
              )}
            </div>
          </div>

          <div className={`rounded-lg p-4 theme-transition ${
            isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
          }`}>
            <h3 className={`text-lg font-semibold mb-3 theme-transition ${
              isDarkMode ? 'text-dark-text' : 'text-light-text'
            }`}>Market Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className={`font-medium mb-2 theme-transition ${
                  isDarkMode ? 'text-dark-text' : 'text-light-text'
                }`}>Target Audience</h4>
                <p className={`text-opacity-80 text-sm theme-transition ${
                  isDarkMode ? 'text-dark-text' : 'text-light-text'
                }`}>
                  {problem.marketAnalysis?.targetAudience || 'Analysis not available'}
                </p>
              </div>
              <div>
                <h4 className={`font-medium mb-2 theme-transition ${
                  isDarkMode ? 'text-dark-text' : 'text-light-text'
                }`}>Competition Level</h4>
                <p className={`text-opacity-80 text-sm theme-transition ${
                  isDarkMode ? 'text-dark-text' : 'text-light-text'
                }`}>
                  {problem.marketAnalysis?.competitionLevel || 'Analysis not available'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemModal;

