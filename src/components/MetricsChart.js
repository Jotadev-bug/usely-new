import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const MetricsChart = ({ metrics, type = 'bar' }) => {
  const { mentions, frustration, reach } = metrics;
  const { isDarkMode } = useContext(ThemeContext);
  
  const maxValue = Math.max(mentions, frustration, reach);
  const scale = 100 / maxValue;

  if (type === 'bar') {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className={`text-sm theme-transition ${
            isDarkMode ? 'text-dark-text' : 'text-light-text'
          }`}>Mentions</span>
          <div className="flex items-center space-x-2">
            <div className={`w-20 rounded-full h-2 theme-transition ${
              isDarkMode ? 'bg-gray-700' : 'bg-light-border'
            }`}>
              <div 
                className="bg-usely-green-soft h-2 rounded-full transition-all duration-300"
                style={{ width: `${(mentions / maxValue) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-usely-green-soft w-8 text-right">
              {mentions}
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className={`text-sm theme-transition ${
            isDarkMode ? 'text-dark-text' : 'text-light-text'
          }`}>Frustration</span>
          <div className="flex items-center space-x-2">
            <div className={`w-20 rounded-full h-2 theme-transition ${
              isDarkMode ? 'bg-gray-700' : 'bg-light-border'
            }`}>
              <div 
                className="bg-usely-green-soft h-2 rounded-full transition-all duration-300"
                style={{ width: `${(frustration / maxValue) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-usely-green-soft w-8 text-right">
              {frustration}
            </span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className={`text-sm theme-transition ${
            isDarkMode ? 'text-dark-text' : 'text-light-text'
          }`}>Reach</span>
          <div className="flex items-center space-x-2">
            <div className={`w-20 rounded-full h-2 theme-transition ${
              isDarkMode ? 'bg-gray-700' : 'bg-light-border'
            }`}>
              <div 
                className="bg-usely-green-soft h-2 rounded-full transition-all duration-300"
                style={{ width: `${(reach / maxValue) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-usely-green-soft w-8 text-right">
              {reach}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'radar') {
    return (
      <div className="relative w-24 h-24 mx-auto">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <polygon
            points={`50,${50 - (mentions * 8)} ${50 + (frustration * 8)},50 50,${50 + (reach * 8)}`}
            fill="rgba(74, 222, 128, 0.2)"
            stroke="rgba(74, 222, 128, 0.8)"
            strokeWidth="2"
          />
          <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(74, 222, 128, 0.3)" strokeWidth="1" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(74, 222, 128, 0.3)" strokeWidth="1" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(74, 222, 128, 0.3)" strokeWidth="1" />
          <circle cx="50" cy="50" r="10" fill="none" stroke="rgba(74, 222, 128, 0.3)" strokeWidth="1" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-lg font-bold text-usely-green-soft">{Math.round((mentions + frustration + reach) / 3 * 20)}</div>
            <div className={`text-xs theme-transition ${
              isDarkMode ? 'text-dark-text text-opacity-70' : 'text-light-text text-opacity-70'
            }`}>Avg</div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default MetricsChart;

