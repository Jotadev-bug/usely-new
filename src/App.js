import React, { useState } from 'react';
import Header from './components/Header';
import ProblemFeed from './components/ProblemFeed';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { FavoritesProvider } from './context/FavoritesContext';

function AppContent() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen theme-transition">
      <Header onSearch={handleSearch} />
      <main className="container mx-auto px-4 py-8">
        <ProblemFeed searchQuery={searchQuery} />
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <FavoritesProvider>
          <AppContent />
        </FavoritesProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;
