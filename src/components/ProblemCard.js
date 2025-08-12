import React, { useState, useContext } from 'react';
import MetricsChart from './MetricsChart';
import { FavoritesContext } from '../context/FavoritesContext';
import { ThemeContext } from '../context/ThemeContext';

const ProblemCard = ({ problem, onOpenModal }) => {
  const [showDetails, setShowDetails] = useState(true);
  const [chartType, setChartType] = useState('bar');
  const { favorites, addToFavorites, removeFromFavorites } = useContext(FavoritesContext);
  const { isDarkMode } = useContext(ThemeContext);
  
  const isFavorite = favorites.some(fav => fav.id === problem.id);

  const getSourceIcon = (source) => {
    if (source === 'Reddit') {
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
        </svg>
      );
    } else if (source === 'Twitter') {
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      );
    } else if (source === 'GitHub') {
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      );
    }
    return null;
  };

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      removeFromFavorites(problem.id);
    } else {
      addToFavorites(problem);
    }
  };

  const handleExport = (format) => {
    const data = {
      title: problem.title,
      concept: problem.concept,
      description: problem.description,
      score: problem.score,
      mentions: problem.mentions,
      frustration: problem.frustration,
      reach: problem.reach,
      sources: problem.sources,
      timestamp: new Date().toISOString()
    };

    if (format === 'csv') {
      const csvContent = `Title,Concept,Description,Score,Mentions,Frustration,Reach,Sources,Timestamp\n"${data.title}","${data.concept}","${data.description}",${data.score},${data.mentions},${data.frustration},${data.reach},"${data.sources.join(', ')}",${data.timestamp}`;
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${problem.concept}-${Date.now()}.csv`;
      a.click();
    } else if (format === 'pdf') {
      window.print();
    }
  };

  const handleShare = (platform) => {
    const text = `Check out this problem: ${problem.title} - ${problem.concept}`;
    const url = window.location.href;
    
    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`);
    } else if (platform === 'email') {
      window.open(`mailto:?subject=${encodeURIComponent(text)}&body=${encodeURIComponent(text + '\n\n' + url)}`);
    }
  };

  return (
    <div className={`border rounded-lg p-6 space-y-4 theme-transition ${
      isDarkMode 
        ? 'bg-dark-card border-gray-700' 
        : 'bg-light-card border-light-border'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className={`text-lg font-semibold mb-2 leading-tight theme-transition ${
            isDarkMode ? 'text-dark-text' : 'text-light-text'
          }`}>
            {problem.title}
          </h3>
          <div className="text-usely-green-soft text-sm font-medium mb-2">
            Idea: {problem.concept}
          </div>
          <p className={`text-sm leading-relaxed theme-transition ${
            isDarkMode ? 'text-dark-text text-opacity-80' : 'text-light-text text-opacity-80'
          }`}>
            {problem.description}
          </p>
        </div>
        <div className="ml-4 flex flex-col items-end space-y-2">
          <div className={`text-xs font-medium px-3 py-1 rounded-full theme-transition ${
            isDarkMode 
              ? 'bg-gray-800 text-dark-text' 
              : 'bg-light-surface text-light-text'
          }`}>
            Score {problem.score}
          </div>
          <button
            onClick={handleFavoriteToggle}
            className={`p-2 rounded-full transition-colors duration-200 ${
              isFavorite 
                ? 'bg-usely-green-soft text-usely-black' 
                : isDarkMode
                  ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
                  : 'bg-light-surface text-light-text hover:bg-light-border'
            }`}
          >
            <svg className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>

      <div className={`rounded-lg p-4 theme-transition ${
        isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <h4 className={`text-sm font-medium theme-transition ${
            isDarkMode ? 'text-dark-text' : 'text-light-text'
          }`}>Metrics Visualization</h4>
          <div className="flex space-x-1">
            <button
              onClick={() => setChartType('bar')}
              className={`px-2 py-1 text-xs rounded ${
                chartType === 'bar' 
                  ? 'bg-usely-green-soft text-usely-black' 
                  : isDarkMode
                    ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
                    : 'bg-light-border text-light-text hover:bg-light-surface'
              }`}
            >
              Bar
            </button>
            <button
              onClick={() => setChartType('radar')}
              className={`px-2 py-1 text-xs rounded ${
                chartType === 'radar' 
                  ? 'bg-usely-green-soft text-usely-black' 
                  : isDarkMode
                    ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
                    : 'bg-light-border text-light-text hover:bg-light-surface'
              }`}
            >
              Radar
            </button>
          </div>
        </div>
        <MetricsChart metrics={problem} type={chartType} />
      </div>

      <div className={`flex items-center justify-between text-xs theme-transition ${
        isDarkMode ? 'text-dark-text text-opacity-60' : 'text-light-text text-opacity-60'
      }`}>
        <div className="flex items-center space-x-2">
          {problem.sources.map((source, index) => (
            <span key={index} className="flex items-center space-x-1">
              <div className="text-usely-green-soft">
                {getSourceIcon(source)}
              </div>
              <span>{source.toLowerCase()}</span>
            </span>
          ))}
        </div>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-usely-green-soft hover:text-usely-green-softer transition-colors duration-200"
        >
          {showDetails ? 'Hide details' : 'Show details'}
        </button>
      </div>

      {showDetails && (
        <div className={`rounded-lg p-4 space-y-3 theme-transition ${
          isDarkMode ? 'bg-gray-800' : 'bg-light-surface'
        }`}>
          <div className={`text-xs uppercase tracking-wide theme-transition ${
            isDarkMode ? 'text-dark-text text-opacity-60' : 'text-light-text text-opacity-60'
          }`}>
            Concept
          </div>
          <div className={`text-lg font-semibold theme-transition ${
            isDarkMode ? 'text-dark-text' : 'text-light-text'
          }`}>
            {problem.concept}
          </div>
          <p className={`text-sm theme-transition ${
            isDarkMode ? 'text-dark-text text-opacity-80' : 'text-light-text text-opacity-80'
          }`}>
            Upgrade to reveal concept pitch, MVP steps, ICP and pricing.
          </p>
        </div>
      )}

      <div className="space-y-2">
        <h4 className={`text-sm font-medium theme-transition ${
          isDarkMode ? 'text-dark-text' : 'text-light-text'
        }`}>Example mentions</h4>
        <div className="space-y-1">
          {problem.exampleMentions.map((mention, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <span className={`theme-transition ${
                isDarkMode ? 'text-dark-text text-opacity-80' : 'text-light-text text-opacity-80'
              }`}>{mention.source}:</span>
              <a href={mention.link} className="text-usely-green-soft underline hover:text-usely-green-softer transition-colors duration-200">
                {mention.text}
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className={`flex flex-wrap gap-2 pt-2 border-t theme-transition ${
        isDarkMode ? 'border-gray-700' : 'border-light-border'
      }`}>
        <button
          onClick={() => onOpenModal(problem)}
          className="px-3 py-1 bg-usely-green-soft text-usely-black text-xs rounded hover:bg-usely-green-softer transition-colors duration-200"
        >
          View Details
        </button>
        <button
          onClick={() => handleExport('csv')}
          className={`px-3 py-1 text-xs rounded transition-colors duration-200 ${
            isDarkMode
              ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
              : 'bg-light-border text-light-text hover:bg-light-surface'
          }`}
        >
          Export CSV
        </button>
        <button
          onClick={() => handleExport('pdf')}
          className={`px-3 py-1 text-xs rounded transition-colors duration-200 ${
            isDarkMode
              ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
              : 'bg-light-border text-light-text hover:bg-light-surface'
          }`}
        >
          Export PDF
        </button>
        <div className="relative group">
          <button className={`px-3 py-1 text-xs rounded transition-colors duration-200 ${
            isDarkMode
              ? 'bg-gray-700 text-dark-text hover:bg-gray-600'
              : 'bg-light-border text-light-text hover:bg-light-surface'
          }`}>
            Share
          </button>
          <div className={`absolute bottom-full left-0 mb-2 border rounded-lg p-2 space-y-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto theme-transition ${
            isDarkMode
              ? 'bg-gray-800 border-gray-700'
              : 'bg-light-card border-light-border'
          }`}>
            <button
              onClick={() => handleShare('twitter')}
              className={`block w-full text-left px-2 py-1 text-xs rounded transition-colors duration-200 ${
                isDarkMode
                  ? 'text-dark-text hover:bg-gray-700'
                  : 'text-light-text hover:bg-light-surface'
              }`}
            >
              Twitter
            </button>
            <button
              onClick={() => handleShare('linkedin')}
              className={`block w-full text-left px-2 py-1 text-xs rounded transition-colors duration-200 ${
                isDarkMode
                  ? 'text-dark-text hover:bg-gray-700'
                  : 'text-light-text hover:bg-light-surface'
              }`}
            >
              LinkedIn
            </button>
            <button
              onClick={() => handleShare('email')}
              className={`block w-full text-left px-2 py-1 text-xs rounded transition-colors duration-200 ${
                isDarkMode
                  ? 'text-dark-text hover:bg-gray-700'
                  : 'text-light-text hover:bg-light-surface'
              }`}
            >
              Email
            </button>
          </div>
        </div>
      </div>

      <div className={`text-xs pt-2 border-t theme-transition ${
        isDarkMode ? 'text-dark-text text-opacity-60 border-gray-700' : 'text-light-text text-opacity-60 border-light-border'
      }`}>
        Signals are heuristic. Validate with user interviews before building.
      </div>
    </div>
  );
};

export default ProblemCard;
