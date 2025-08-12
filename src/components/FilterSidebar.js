import React, { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const FilterSidebar = ({ filters, onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { isDarkMode } = useContext(ThemeContext);

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const handleSourceToggle = (source) => {
    const currentSources = filters.sources || [];
    const newSources = currentSources.includes(source)
      ? currentSources.filter(s => s !== source)
      : [...currentSources, source];
    handleFilterChange('sources', newSources);
  };

  const handleCategoryToggle = (category) => {
    const currentCategories = filters.categories || [];
    const newCategories = currentCategories.includes(category)
      ? currentCategories.filter(c => c !== category)
      : [...currentCategories, category];
    handleFilterChange('categories', newCategories);
  };

  const handleMetricToggle = (metric) => {
    const currentMetrics = filters.metrics || [];
    const newMetrics = currentMetrics.includes(metric)
      ? currentMetrics.filter(m => m !== metric)
      : [...currentMetrics, metric];
    handleFilterChange('metrics', newMetrics);
  };

  const CustomCheckbox = ({ checked, onChange, label, type = 'default' }) => (
    <label className={`flex items-center p-3 rounded-xl border transition-all duration-200 cursor-pointer group theme-transition ${
      isDarkMode
        ? 'bg-gray-800/60 border-usely-green-soft/30 hover:border-usely-green-soft hover:bg-gray-800/80'
        : 'bg-light-card border-usely-green-soft/30 hover:border-usely-green-soft hover:bg-light-surface'
    }`}>
      <div className="custom-checkbox">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div className={`checkbox-custom ${
          checked 
            ? 'border-usely-green-soft bg-usely-green-soft' 
            : 'border-gray-500 bg-transparent'
        }`}>
          {checked && (
            <svg 
              className="w-3 h-3 text-usely-black absolute inset-0 m-auto" 
              fill="currentColor" 
              viewBox="0 0 20 20"
              style={{
                animation: 'checkboxPop 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)'
              }}
            >
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </div>
      </div>
      <span className={`ml-3 transition-colors duration-200 ${
        isDarkMode
          ? 'text-gray-200 group-hover:text-usely-white'
          : 'text-light-text group-hover:text-light-text'
      }`}>{label}</span>
    </label>
  );

  return (
    <div className="lg:block">
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full p-4 border rounded-xl flex items-center justify-between shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] theme-transition ${
            isDarkMode
              ? 'bg-dark-bg border-usely-green-soft text-dark-text'
              : 'bg-light-bg border-usely-green-soft text-light-text'
          }`}
        >
          <span className="font-semibold">Filters</span>
          <svg className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      <div className={`lg:block ${isOpen ? 'block' : 'hidden'}`}>
        <div className={`border rounded-2xl p-6 space-y-8 shadow-2xl theme-transition ${
          isDarkMode
            ? 'bg-dark-bg border-usely-green-soft'
            : 'bg-light-bg border-usely-green-soft'
        }`}>
          
          <div className="text-center pb-4 border-b border-usely-green-soft/30">
            <h2 className="text-xl font-bold text-usely-green-soft">
              Filter Options
            </h2>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-usely-green-soft uppercase tracking-wider mb-3">Sort By</h3>
            <div className="relative">
              <select
                value={filters.sortBy || 'score'}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className={`w-full p-3 border rounded-xl focus:ring-2 focus:ring-usely-green-soft/50 focus:border-usely-green-soft transition-all duration-200 appearance-none cursor-pointer theme-transition ${
                  isDarkMode
                    ? 'bg-gray-800/80 border-usely-green-soft/50 text-dark-text'
                    : 'bg-light-card border-usely-green-soft/50 text-light-text'
                }`}
              >
                <option value="score">Score (High to Low)</option>
                <option value="mentions">Mentions</option>
                <option value="frustration">Frustration</option>
                <option value="reach">Reach</option>
                <option value="timestamp">Recent</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <svg className="w-4 h-4 text-usely-green-soft" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-usely-green-soft uppercase tracking-wider mb-3">Sources</h3>
            <div className="grid grid-cols-1 gap-3">
              {['Reddit', 'Twitter', 'GitHub'].map(source => (
                <CustomCheckbox
                  key={source}
                  checked={(filters.sources || []).includes(source)}
                  onChange={() => handleSourceToggle(source)}
                  label={source}
                  type="source"
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-usely-green-soft uppercase tracking-wider mb-3">Categories</h3>
            <div className="grid grid-cols-1 gap-3">
              {['Technology', 'Business', 'Health', 'Education', 'Finance', 'Entertainment'].map(category => (
                <CustomCheckbox
                  key={category}
                  checked={(filters.categories || []).includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  label={category}
                  type="category"
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-usely-green-soft uppercase tracking-wider mb-3">Score Range</h3>
            <div className={`p-4 rounded-xl border theme-transition ${
              isDarkMode
                ? 'bg-gray-800/40 border-usely-green-soft/30'
                : 'bg-light-card border-usely-green-soft/30'
            }`}>
              <div className="flex items-center space-x-3 mb-2">
                <span className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-light-text-secondary'
                }`}>Min Score:</span>
                <span className="text-lg font-semibold text-usely-green-soft">{filters.minScore || 0}</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                value={filters.minScore || 0}
                onChange={(e) => handleFilterChange('minScore', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #4ADE80 0%, #4ADE80 ${(filters.minScore || 0) * 2}%, #374151 ${(filters.minScore || 0) * 2}%, #374151 100%)`
                }}
              />
              <div className={`flex justify-between text-xs mt-1 ${
                isDarkMode ? 'text-gray-500' : 'text-light-text-secondary'
              }`}>
                <span>0</span>
                <span>25</span>
                <span>50</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-usely-green-soft uppercase tracking-wider mb-3">Metrics</h3>
            <div className="grid grid-cols-1 gap-3">
              {['mentions', 'frustration', 'reach'].map(metric => (
                <CustomCheckbox
                  key={metric}
                  checked={(filters.metrics || []).includes(metric)}
                  onChange={() => handleMetricToggle(metric)}
                  label={metric.charAt(0).toUpperCase() + metric.slice(1)}
                  type="metric"
                />
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-usely-green-soft/30">
            <button
              onClick={() => onFilterChange({})}
              className={`w-full p-3 border rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl theme-transition ${
                isDarkMode
                  ? 'bg-gray-800 border-usely-green-soft/50 text-dark-text hover:bg-gray-700 hover:border-usely-green-soft'
                  : 'bg-light-card border-usely-green-soft/50 text-light-text hover:bg-light-surface hover:border-usely-green-soft'
              }`}
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;

